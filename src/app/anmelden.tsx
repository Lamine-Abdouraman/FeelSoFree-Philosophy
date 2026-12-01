import { router } from 'expo-router';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, StyleSheet, TextInput, View } from 'react-native';

import { Appear, Button, Card, Chip, Screen, T } from '@/components/ui';
import { APP_NAME } from '@/constants/app';
import { useTheme } from '@/hooks/use-theme';
import { accountsEnabled, resetPassword, signIn, signUp } from '@/lib/account';

type Mode = 'login' | 'register';

export default function SignInScreen() {
  const theme = useTheme();
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const valid = /\S+@\S+\.\S+/.test(email) && password.length >= 6;

  async function submit() {
    setBusy(true);
    setError(null);
    setInfo(null);
    if (mode === 'login') {
      const err = await signIn(email, password);
      setBusy(false);
      if (err) setError(err);
      else router.back();
      return;
    }
    const { error: err, needsConfirmation } = await signUp(email, password);
    setBusy(false);
    if (err) setError(err);
    else if (needsConfirmation) {
      setInfo('Fast geschafft! Wir haben dir eine E-Mail geschickt. Bestätige den Link darin und melde dich dann hier an.');
      setMode('login');
    } else router.back();
  }

  async function forgot() {
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Gib zuerst deine E-Mail-Adresse ein.');
      return;
    }
    const err = await resetPassword(email);
    if (err) setError(err);
    else setInfo('Wir haben dir einen Link zum Zurücksetzen deines Passworts geschickt.');
  }

  const fieldStyle = [styles.field, { color: theme.text, borderColor: theme.border, backgroundColor: theme.background }];

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen header tabbed={false}>
        <Appear style={{ alignItems: 'center', gap: 8 }}>
          <Image source={require('@/assets/images/mark.png')} style={{ width: 72, height: 72 }} accessibilityIgnoresInvertColors />
          <T variant="title" style={{ textAlign: 'center' }}>
            {mode === 'login' ? 'Willkommen zurück' : 'Konto erstellen'}
          </T>
          <T variant="caption" style={{ textAlign: 'center' }}>
            Mit einem Konto sind Profil, Favoriten und Einstellungen von {APP_NAME} auf all deinen Geräten dabei.
          </T>
        </Appear>

        {!accountsEnabled ? (
          <Card>
            <T variant="heading">Noch nicht verfügbar</T>
            <T variant="caption">Die Anmeldung wird gerade eingerichtet. Du kannst die App bis dahin ganz normal ohne Konto nutzen.</T>
          </Card>
        ) : (
          <Appear index={1}>
            <Card>
              <View style={styles.modes}>
                <Chip label="Anmelden" selected={mode === 'login'} onPress={() => setMode('login')} />
                <Chip label="Registrieren" selected={mode === 'register'} onPress={() => setMode('register')} />
              </View>

              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="E-Mail"
                placeholderTextColor={theme.textSecondary}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                accessibilityLabel="E-Mail"
                style={fieldStyle}
              />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder={mode === 'register' ? 'Passwort (mind. 6 Zeichen)' : 'Passwort'}
                placeholderTextColor={theme.textSecondary}
                secureTextEntry
                autoCapitalize="none"
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                textContentType={mode === 'register' ? 'newPassword' : 'password'}
                accessibilityLabel="Passwort"
                onSubmitEditing={() => valid && !busy && submit()}
                style={fieldStyle}
              />

              {error && <T style={{ color: theme.danger }}>{error}</T>}
              {info && <T style={{ color: theme.accent }}>{info}</T>}

              <Button
                label={busy ? 'Einen Moment …' : mode === 'login' ? 'Anmelden' : 'Konto erstellen'}
                disabled={!valid || busy}
                onPress={submit}
              />
              {mode === 'login' && <Button label="Passwort vergessen?" kind="secondary" onPress={forgot} />}
            </Card>
          </Appear>
        )}
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  modes: { flexDirection: 'row', gap: 8 },
  field: { minHeight: 48, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
});
