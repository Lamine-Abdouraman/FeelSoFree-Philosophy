import { useEffect, useState } from 'react';
import { Alert, Linking, Platform, Pressable, StyleSheet, View } from 'react-native';

import { Button, Card, T, Toggle } from '@/components/ui';
import { APP_NAME } from '@/constants/app';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { notificationsSupported, requestPermission, scheduledCount, sendTestNotification } from '@/lib/notifications';
import { updateSettings, useSettings } from '@/lib/settings';

const pad = (n: number) => String(n).padStart(2, '0');

function Stepper({ label, value, onChange }: { label: string; value: string; onChange: (delta: number) => void }) {
  const theme = useTheme();
  const btn = (delta: number, sign: string) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label} ${delta > 0 ? 'erhöhen' : 'verringern'}`}
      onPress={() => onChange(delta)}
      hitSlop={6}
      style={({ pressed }) => [styles.stepBtn, { backgroundColor: theme.backgroundSelected, opacity: pressed ? 0.6 : 1 }]}>
      <T variant="heading">{sign}</T>
    </Pressable>
  );
  return (
    <View style={styles.stepper}>
      {btn(-1, '−')}
      <T style={styles.stepValue} accessibilityLabel={`${label} ${value}`}>
        {value}
      </T>
      {btn(1, '+')}
    </View>
  );
}

/** Daily notification: on/off, time, status and a test button. */
export function ReminderSettings() {
  const settings = useSettings();
  const [scheduled, setScheduled] = useState<number | null>(null);

  // Settings changes re-plan notifications (see lib/notifications); show the result.
  useEffect(() => {
    scheduledCount()
      .then(setScheduled)
      .catch(() => setScheduled(null));
  }, [settings]);

  if (!notificationsSupported) {
    return (
      <Card>
        <T variant="heading">Tägliche Mitteilung</T>
        <T variant="caption">
          {Platform.OS === 'web'
            ? 'Tägliche Mitteilungen gibt es auf iOS und Android. Öffne die App auf deinem Handy, um sie einzurichten.'
            : 'Expo Go auf Android unterstützt keine Mitteilungen mehr. In der installierten App funktionieren sie.'}
        </T>
      </Card>
    );
  }

  async function toggle(enabled: boolean) {
    if (enabled && !(await requestPermission())) {
      Alert.alert('Mitteilungen sind deaktiviert', `Erlaube ${APP_NAME} in den Systemeinstellungen, dir Mitteilungen zu senden.`, [
        { text: 'Abbrechen', style: 'cancel' },
        { text: 'Einstellungen öffnen', onPress: () => Linking.openSettings() },
      ]);
      return;
    }
    updateSettings({ enabled });
  }

  const changeHour = (d: number) => updateSettings({ hour: (settings.hour + d + 24) % 24 });
  const changeMinute = (d: number) => updateSettings({ minute: (settings.minute + d * 5 + 60) % 60 });

  return (
    <Card>
      <View style={styles.row}>
        <View style={{ flex: 1, gap: 2 }}>
          <T variant="heading">Tägliche Mitteilung</T>
          <T variant="caption">Ein neues Zitat pro Tag, im Wechsel aller Denkschulen.</T>
        </View>
        <Toggle value={settings.enabled} onValueChange={toggle} accessibilityLabel="Tägliche Mitteilung" />
      </View>

      {settings.enabled && (
        <>
          <View style={styles.time}>
            <Stepper label="Stunde" value={pad(settings.hour)} onChange={changeHour} />
            <T variant="title">:</T>
            <Stepper label="Minute" value={pad(settings.minute)} onChange={changeMinute} />
          </View>
          {scheduled !== null && (
            <T variant="caption">
              {scheduled > 0
                ? `Die nächsten ${scheduled} Zitate sind eingeplant, täglich um ${pad(settings.hour)}:${pad(settings.minute)} Uhr.`
                : 'Keine Mitteilungen eingeplant – prüfe die Berechtigung in den Systemeinstellungen.'}
            </T>
          )}
          <Button
            label="Test-Mitteilung in 5 Sekunden"
            kind="secondary"
            onPress={async () => {
              if (!(await sendTestNotification())) Alert.alert('Keine Berechtigung für Mitteilungen.');
            }}
          />
        </>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  time: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  stepper: { alignItems: 'center', gap: 8 },
  stepBtn: { width: 48, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  stepValue: { fontFamily: Fonts.serif, fontSize: 46, lineHeight: 54, fontVariant: ['tabular-nums'] },
});
