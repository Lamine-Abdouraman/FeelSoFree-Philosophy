import { useSyncExternalStore } from 'react';

import { getItem, setItem } from '@/lib/storage';

export type AccentKey = 'blau' | 'teal' | 'orange' | 'violett' | 'gruen';
export type ThemeMode = 'system' | 'light' | 'dark';

export type Settings = {
  // — Daily reminder (device-specific, not synced) —
  enabled: boolean;
  hour: number;
  minute: number;
  /** Philosophers whose quotes are sent. Empty = all. */
  philosopherIds: string[];

  // — Profile & personalisation (synced when logged in) —
  displayName: string;
  avatar: string;
  accent: AccentKey;
  themeMode: ThemeMode;
  quoteSize: 'normal' | 'gross';
  favorites: string[];
  /** A favorite pinned as personal motto on the profile. */
  mottoId: string | null;
  /** School id the mentor speaks for, or null for all schools. */
  mentorSchool: string | null;
  inviteCode: string;
  invitedBy: string | null;
};

const KEY = 'settings.v1';

// No 0/O/1/I – codes get read out loud and typed by hand.
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function newInviteCode() {
  return Array.from({ length: 6 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
}

const DEFAULTS: Omit<Settings, 'inviteCode'> = {
  enabled: false,
  hour: 8,
  minute: 0,
  philosopherIds: [],
  displayName: '',
  avatar: '🕊️',
  accent: 'blau',
  themeMode: 'system',
  quoteSize: 'normal',
  favorites: [],
  mottoId: null,
  mentorSchool: null,
  invitedBy: null,
};

function load(): Settings {
  let stored: Partial<Settings> = {};
  try {
    const raw = getItem(KEY);
    if (raw) stored = JSON.parse(raw);
  } catch {}
  const s: Settings = { ...DEFAULTS, inviteCode: '', ...stored };
  if (!s.inviteCode) {
    s.inviteCode = newInviteCode();
    setItem(KEY, JSON.stringify(s));
  }
  return s;
}

let current: Settings | null = null;
const listeners = new Set<() => void>();

export function getSettings(): Settings {
  return (current ??= load());
}

export function updateSettings(patch: Partial<Settings>) {
  current = { ...getSettings(), ...patch };
  setItem(KEY, JSON.stringify(current));
  listeners.forEach((l) => l());
}

export function subscribeSettings(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useSettings() {
  return useSyncExternalStore(subscribeSettings, getSettings, getSettings);
}

/** Turns a set of philosophers (one, or a whole school) on or off. Never leaves the selection empty. */
export function setPhilosophersSelected(ids: string[], on: boolean, allIds: string[]) {
  const selected = getSettings().philosopherIds;
  // "All" is stored as []; expand it before removing any.
  const base = selected.length === 0 ? allIds : selected;
  const next = on ? [...new Set([...base, ...ids])] : base.filter((x) => !ids.includes(x));
  if (next.length === 0) return;
  updateSettings({ philosopherIds: next.length === allIds.length ? [] : next });
}

export function togglePhilosopher(id: string, allIds: string[]) {
  const s = getSettings().philosopherIds;
  setPhilosophersSelected([id], s.length > 0 && !s.includes(id), allIds);
}

export function toggleFavorite(quoteId: string) {
  const { favorites, mottoId } = getSettings();
  const isFav = favorites.includes(quoteId);
  updateSettings({
    favorites: isFav ? favorites.filter((id) => id !== quoteId) : [quoteId, ...favorites],
    // Un-favoriting the motto also clears it.
    mottoId: isFav && mottoId === quoteId ? null : mottoId,
  });
}
