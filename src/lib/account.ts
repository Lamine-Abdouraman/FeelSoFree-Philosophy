// Optional account: the app works fully as a guest; signing in syncs profile, favorites and
// preferences to the Supabase `profiles` table (schema: supabase/schema.sql).
import type { Session } from '@supabase/supabase-js';
import { useSyncExternalStore } from 'react';

import { getSettings, newInviteCode, subscribeSettings, updateSettings, type Settings } from '@/lib/settings';
import { supabase } from '@/lib/supabase';

export const accountsEnabled = supabase !== null;

let session: Session | null = null;
const listeners = new Set<() => void>();
const setSession = (s: Session | null) => {
  session = s;
  listeners.forEach((l) => l());
};

export function useSession() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => session,
    () => session,
  );
}

// — Sync —

// The reminder switch depends on this device's notification permission, so it stays local.
type Synced = Omit<Settings, 'enabled'>;
const toSynced = ({ enabled: _enabled, ...rest }: Settings): Synced => rest;

let applyingRemote = false;
let pushTimer: ReturnType<typeof setTimeout> | null = null;

async function push() {
  if (!supabase || !session) return;
  const s = getSettings();
  const { error } = await supabase.from('profiles').upsert({
    id: session.user.id,
    data: toSynced(s),
    invite_code: s.inviteCode,
    invited_by: s.invitedBy,
    updated_at: new Date().toISOString(),
  });
  // Another user already owns this invite code – pick a fresh one and retry once.
  if (error?.code === '23505') {
    applyingRemote = true;
    updateSettings({ inviteCode: newInviteCode() });
    applyingRemote = false;
    await supabase.from('profiles').upsert({ id: session.user.id, data: toSynced(getSettings()), invite_code: getSettings().inviteCode });
  }
}

function schedulePush() {
  if (applyingRemote || !session) return;
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => push().catch(() => {}), 800);
}

/** On sign-in: merge the stored profile into local settings (remote wins, favorites are united), then upload. */
async function pull(userId: string) {
  if (!supabase) return;
  const { data } = await supabase.from('profiles').select('data, invite_code, invited_by').eq('id', userId).maybeSingle();
  if (data) {
    const local = getSettings();
    const remote = (data.data ?? {}) as Partial<Synced>;
    applyingRemote = true;
    updateSettings({
      ...remote,
      favorites: [...new Set([...(remote.favorites ?? []), ...local.favorites])],
      inviteCode: data.invite_code ?? local.inviteCode,
      invitedBy: data.invited_by ?? local.invitedBy,
    });
    applyingRemote = false;
  }
  await push();
}

if (supabase) {
  supabase.auth.onAuthStateChange((event, next) => {
    const wasSignedIn = session !== null;
    setSession(next);
    // Defer out of the auth callback – Supabase warns against awaiting its own calls inside it.
    if (next && (!wasSignedIn || event === 'SIGNED_IN')) setTimeout(() => pull(next.user.id).catch(() => {}), 0);
  });
  subscribeSettings(schedulePush);
}

// — Actions (return a German error message, or null on success) —

function translate(message: string): string {
  if (/invalid login credentials/i.test(message)) return 'E-Mail oder Passwort ist falsch.';
  if (/already registered|already exists/i.test(message)) return 'Für diese E-Mail gibt es schon ein Konto. Melde dich an.';
  if (/email not confirmed/i.test(message)) return 'Bitte bestätige zuerst deine E-Mail über den Link, den wir dir geschickt haben.';
  if (/password should be at least/i.test(message)) return 'Das Passwort muss mindestens 6 Zeichen lang sein.';
  if (/invalid.*email|unable to validate email/i.test(message)) return 'Bitte gib eine gültige E-Mail-Adresse ein.';
  if (/rate limit|too many/i.test(message)) return 'Zu viele Versuche. Warte kurz und probiere es noch einmal.';
  if (/network|fetch/i.test(message)) return 'Keine Verbindung. Prüfe dein Internet.';
  return message;
}

export async function signIn(email: string, password: string) {
  if (!supabase) return 'Anmeldung ist noch nicht eingerichtet.';
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  return error ? translate(error.message) : null;
}

/** Resolves to { error } or { needsConfirmation } when the project requires email confirmation. */
export async function signUp(email: string, password: string) {
  if (!supabase) return { error: 'Anmeldung ist noch nicht eingerichtet.', needsConfirmation: false };
  const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
  if (error) return { error: translate(error.message), needsConfirmation: false };
  return { error: null, needsConfirmation: !data.session };
}

export async function resetPassword(email: string) {
  if (!supabase) return 'Anmeldung ist noch nicht eingerichtet.';
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
  return error ? translate(error.message) : null;
}

export async function signOut() {
  await supabase?.auth.signOut();
}

/** Deletes the account and its profile (required by the App Store for apps with sign-up). */
export async function deleteAccount() {
  if (!supabase) return 'Anmeldung ist noch nicht eingerichtet.';
  const { error } = await supabase.rpc('delete_user');
  if (error) return translate(error.message);
  await supabase.auth.signOut();
  return null;
}

export async function inviteCount(): Promise<number | null> {
  if (!supabase || !session) return null;
  const { data, error } = await supabase.rpc('invite_count');
  return error ? null : (data as number);
}

/** Stores who invited this user. Checks the code server-side when an account backend exists. */
export async function redeemInviteCode(raw: string) {
  const code = raw.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) return 'Ein Einladungscode hat 6 Zeichen.';
  if (code === getSettings().inviteCode) return 'Das ist dein eigener Code.';
  if (supabase) {
    const { data, error } = await supabase.rpc('invite_code_exists', { code });
    if (!error && data === false) return 'Diesen Code gibt es nicht.';
  }
  updateSettings({ invitedBy: code });
  return null;
}
