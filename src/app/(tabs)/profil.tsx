import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { QuoteCard } from '@/components/quote-card';
import { ReminderSettings } from '@/components/reminder-settings';
import { Appear, Button, Card, Chip, Screen, T } from '@/components/ui';
import { Accents, Fonts } from '@/constants/theme';
import { getQuote } from '@/db/database';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/hooks/use-theme';
import { accountsEnabled, deleteAccount, inviteCount, redeemInviteCode, signOut, useSession } from '@/lib/account';
import { shareInvite } from '@/lib/invite';
import { updateSettings, useSettings, type AccentKey, type ThemeMode } from '@/lib/settings';

const AVATARS = ['🕊️', '🦉', '🏛️', '📜', '🌿', '🌊', '☀️', '🌙', '🔥', '⛰️', '🌸', '🦁'];
const THEME_MODES: { key: ThemeMode; label: string }[] = [
  { key: 'system', label: 'System' },
  { key: 'light', label: 'Hell' },
  { key: 'dark', label: 'Dunkel' },
];

function Section({ title, children, index }: { title: string; children: React.ReactNode; index: number }) {
  return (
    <Appear index={index} style={{ gap: 10 }}>
      <T variant="eyebrow">{title}</T>
      {children}
    </Appear>
  );
}

export default function ProfileScreen() {
  const theme = useTheme();
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const settings = useSettings();
  const session = useSession();
  const [name, setName] = useState(settings.displayName);
  const [showAllFavs, setShowAllFavs] = useState(false);
  const [code, setCode] = useState('');
  const [codeMsg, setCodeMsg] = useState<string | null>(null);
  const [invited, setInvited] = useState<number | null>(null);

  // Keep the field in sync when the profile arrives from the cloud after sign-in.
  const [syncedName, setSyncedName] = useState(settings.displayName);
  if (syncedName !== settings.displayName) {
    setSyncedName(settings.displayName);
    setName(settings.displayName);
  }
  useEffect(() => {
    inviteCount().then(setInvited);
  }, [session]);

  const favorites = useMemo(
    () => settings.favorites.map((id) => getQuote(id)).filter((q) => q !== null),
    [settings.favorites],
  );
  const motto = settings.mottoId ? getQuote(settings.mottoId) : null;
  const shownFavs = showAllFavs ? favorites : favorites.slice(0, 3);

  function confirmDelete() {
    Alert.alert('Konto löschen?', 'Dein Konto und dein gespeichertes Profil werden endgültig gelöscht. Auf diesem Gerät bleiben deine Einstellungen erhalten.', [
      { text: 'Abbrechen', style: 'cancel' },
      {
        text: 'Endgültig löschen',
        style: 'destructive',
        onPress: async () => {
          const error = await deleteAccount();
          if (error) Alert.alert('Löschen fehlgeschlagen', error);
        },
      },
    ]);
  }

  return (
    <Screen>
      <Appear style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: theme.backgroundSelected, borderColor: theme.accent }]}>
          <Text style={styles.avatarEmoji}>{settings.avatar}</Text>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <T variant="title" numberOfLines={1}>
            {settings.displayName.trim() || 'Willkommen'}
          </T>
          <T variant="caption">{session ? session.user.email : 'Gast – nicht angemeldet'}</T>
        </View>
      </Appear>

      {motto && (
        <Section title="Mein Motto" index={1}>
          <QuoteCard quote={motto} />
        </Section>
      )}

      <Section title="Profil anpassen" index={2}>
        <Card>
          <T variant="heading">Name</T>
          <TextInput
            value={name}
            onChangeText={setName}
            onEndEditing={() => updateSettings({ displayName: name.trim() })}
            onBlur={() => updateSettings({ displayName: name.trim() })}
            placeholder="Wie sollen wir dich nennen?"
            placeholderTextColor={theme.textSecondary}
            autoComplete="name"
            maxLength={40}
            accessibilityLabel="Anzeigename"
            style={[styles.field, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
          />

          <T variant="heading">Avatar</T>
          <View style={styles.wrap}>
            {AVATARS.map((a) => (
              <Pressable
                key={a}
                accessibilityRole="button"
                accessibilityLabel={`Avatar ${a}`}
                accessibilityState={{ selected: settings.avatar === a }}
                onPress={() => updateSettings({ avatar: a })}
                style={[
                  styles.avatarOption,
                  { borderColor: settings.avatar === a ? theme.accent : 'transparent', backgroundColor: theme.backgroundSelected },
                ]}>
                <Text style={{ fontSize: 24 }}>{a}</Text>
              </Pressable>
            ))}
          </View>

          <T variant="heading">Akzentfarbe</T>
          <View style={styles.wrap}>
            {(Object.keys(Accents) as AccentKey[]).map((k) => (
              <Pressable
                key={k}
                accessibilityRole="button"
                accessibilityLabel={`Akzentfarbe ${Accents[k].label}`}
                accessibilityState={{ selected: settings.accent === k }}
                onPress={() => updateSettings({ accent: k })}
                style={styles.swatchWrap}>
                <View
                  style={[
                    styles.swatch,
                    { backgroundColor: Accents[k][scheme], borderColor: settings.accent === k ? theme.text : 'transparent' },
                  ]}
                />
                <T variant="caption" style={{ fontSize: 12 }}>
                  {Accents[k].label}
                </T>
              </Pressable>
            ))}
          </View>

          <T variant="heading">Erscheinungsbild</T>
          <View style={styles.wrap}>
            {THEME_MODES.map((m) => (
              <Chip key={m.key} label={m.label} selected={settings.themeMode === m.key} onPress={() => updateSettings({ themeMode: m.key })} />
            ))}
          </View>

          <T variant="heading">Schriftgröße der Zitate</T>
          <View style={styles.wrap}>
            <Chip label="Normal" selected={settings.quoteSize === 'normal'} onPress={() => updateSettings({ quoteSize: 'normal' })} />
            <Chip label="Groß" selected={settings.quoteSize === 'gross'} onPress={() => updateSettings({ quoteSize: 'gross' })} />
          </View>
        </Card>
      </Section>

      <Section title="Erinnerung" index={3}>
        <ReminderSettings />
      </Section>

      <Section title={`Favoriten (${favorites.length})`} index={4}>
        {favorites.length === 0 ? (
          <Card>
            <T variant="caption">Tippe bei einem Zitat auf ♡, um es hier zu sammeln. Ein Favorit kann dein persönliches Motto werden.</T>
          </Card>
        ) : (
          <>
            {shownFavs.map((q) => (
              <QuoteCard
                key={q.id}
                quote={q}
                footer={
                  <View style={{ alignSelf: 'flex-start' }}>
                    <Chip
                      label={settings.mottoId === q.id ? 'Mein Motto ✓' : 'Als Motto wählen'}
                      selected={settings.mottoId === q.id}
                      onPress={() => updateSettings({ mottoId: settings.mottoId === q.id ? null : q.id })}
                    />
                  </View>
                }
              />
            ))}
            {favorites.length > 3 && (
              <Button
                label={showAllFavs ? 'Weniger anzeigen' : `Alle ${favorites.length} anzeigen`}
                kind="secondary"
                onPress={() => setShowAllFavs(!showAllFavs)}
              />
            )}
          </>
        )}
      </Section>

      <Section title="Freunde einladen" index={5}>
        <Card>
          <T>Teile die Weisheit: Deine Einladung enthält einen Link zur App und deinen persönlichen Code.</T>
          <View style={[styles.codeBox, { borderColor: theme.accent }]}>
            <T variant="caption">Dein Einladungscode</T>
            <Text selectable style={[styles.code, { color: theme.accent }]}>
              {settings.inviteCode}
            </Text>
          </View>
          {invited !== null && (
            <T variant="caption">
              {invited === 0 ? 'Noch niemand hat sich mit deinem Code angemeldet.' : `${invited} ${invited === 1 ? 'Person hat' : 'Personen haben'} sich mit deinem Code angemeldet.`}
            </T>
          )}
          <Button label="Einladung teilen" onPress={() => shareInvite()} />

          {settings.invitedBy ? (
            <T variant="caption">Du wurdest mit dem Code {settings.invitedBy} eingeladen.</T>
          ) : (
            <View style={{ gap: 8 }}>
              <T variant="heading">Selbst eingeladen worden?</T>
              <View style={styles.row}>
                <TextInput
                  value={code}
                  onChangeText={(t) => {
                    setCode(t.toUpperCase());
                    setCodeMsg(null);
                  }}
                  placeholder="CODE"
                  placeholderTextColor={theme.textSecondary}
                  autoCapitalize="characters"
                  autoCorrect={false}
                  maxLength={6}
                  accessibilityLabel="Einladungscode eingeben"
                  style={[styles.field, styles.codeField, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }]}
                />
                <View>
                  <Button
                    label="Einlösen"
                    kind="secondary"
                    disabled={code.length !== 6}
                    onPress={async () => setCodeMsg((await redeemInviteCode(code)) ?? 'Danke – der Code wurde gespeichert.')}
                  />
                </View>
              </View>
              {codeMsg && <T variant="caption">{codeMsg}</T>}
            </View>
          )}
        </Card>
      </Section>

      <Section title="Konto" index={6}>
        <Card>
          {!accountsEnabled ? (
            <T variant="caption">Die Anmeldung wird gerade eingerichtet. Bis dahin werden dein Profil und deine Favoriten auf diesem Gerät gespeichert.</T>
          ) : session ? (
            <>
              <T>
                Angemeldet als <Text style={{ fontFamily: Fonts.rounded }}>{session.user.email}</Text>. Profil, Favoriten und
                Einstellungen werden automatisch gesichert.
              </T>
              <Button label="Abmelden" kind="secondary" onPress={() => signOut()} />
              <Button label="Konto löschen" kind="danger" onPress={confirmDelete} />
            </>
          ) : (
            <>
              <T>Melde dich an, um Profil und Favoriten zu sichern und auf all deinen Geräten zu nutzen.</T>
              <Button label="Anmelden oder registrieren" onPress={() => router.push('/anmelden')} />
            </>
          )}
        </Card>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  avatarEmoji: { fontSize: 38 },
  field: { minHeight: 46, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatarOption: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  swatchWrap: { alignItems: 'center', gap: 4, minWidth: 60 },
  swatch: { width: 36, height: 36, borderRadius: 18, borderWidth: 3 },
  codeBox: { borderWidth: 1.5, borderStyle: 'dashed', borderRadius: 14, paddingVertical: 12, alignItems: 'center', gap: 2 },
  code: { fontFamily: Fonts.rounded, fontSize: 30, letterSpacing: 6 },
  codeField: { flex: 1, fontFamily: Fonts.rounded, letterSpacing: 4, textAlign: 'center' },
});
