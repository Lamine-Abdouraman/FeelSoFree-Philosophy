import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { DailyQuoteVisual } from '@/components/visuals/daily-visual';
import { Appear, Button, Card, Screen, T } from '@/components/ui';
import { APP_NAME } from '@/constants/app';
import { Fonts } from '@/constants/theme';
import { getPhilosophers, getQuotes } from '@/db/database';
import { useTheme } from '@/hooks/use-theme';
import { bySchool, quoteForDay } from '@/lib/daily';
import { notificationsSupported } from '@/lib/notifications';
import { useSettings } from '@/lib/settings';

function greeting(hour: number) {
  if (hour < 5) return 'Gute Nacht';
  if (hour < 11) return 'Guten Morgen';
  if (hour < 17) return 'Guten Tag';
  return 'Guten Abend';
}

export default function TodayScreen() {
  const theme = useTheme();
  const settings = useSettings();
  const pool = useMemo(() => getQuotes(settings.philosopherIds), [settings.philosopherIds]);
  const [today] = useState(() => new Date());
  const school = useMemo(() => bySchool(getPhilosophers()), []);
  const daily = quoteForDay(pool, today, school);
  const [extra, setExtra] = useState<string | null>(null);
  const shown = (extra && pool.find((q) => q.id === extra)) || daily;

  const dateLabel = today.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  const name = settings.displayName.trim();

  function another() {
    // Pick a school first, then a quote in it – otherwise the large Stoa collection dominates.
    const others = pool.filter((q) => q.id !== shown?.id);
    const schools = [...new Set(others.map(school))];
    if (!schools.length) return;
    const pick = schools[Math.floor(Math.random() * schools.length)];
    const inSchool = others.filter((q) => school(q) === pick);
    setExtra(inSchool[Math.floor(Math.random() * inSchool.length)].id);
  }

  return (
    <Screen>
      <Appear style={styles.brand}>
        <Image source={require('@/assets/images/mark.png')} style={styles.mark} accessibilityIgnoresInvertColors />
        <View>
          <T style={[styles.wordmark, { color: theme.text }]}>{APP_NAME.toLowerCase()}</T>
          <T variant="eyebrow" style={{ fontSize: 10 }}>
            philosophy
          </T>
        </View>
      </Appear>

      <Appear index={1}>
        <T variant="eyebrow">{dateLabel}</T>
        <T variant="title">
          {extra ? 'Noch ein Gedanke' : `${greeting(today.getHours())}${name ? `, ${name}` : ''}`}
        </T>
      </Appear>

      {/* The object depends on the quote's school; re-keyed per quote so its animation replays. */}
      {shown && <DailyQuoteVisual key={shown.id} quote={shown} />}

      <Appear index={3} style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Button label="Weiteres Zitat" kind="secondary" onPress={another} />
        </View>
        {extra && (
          <View style={{ flex: 1 }}>
            <Button label="Zum Tageszitat" kind="secondary" onPress={() => setExtra(null)} />
          </View>
        )}
      </Appear>

      {notificationsSupported && !settings.enabled && (
        <Appear index={4}>
          <Card>
            <T variant="heading">Jeden Morgen ein Gedanke</T>
            <T variant="caption">Lass dir das Zitat des Tages zu deiner Wunschzeit als Mitteilung schicken.</T>
            <Button label="Erinnerung einrichten" onPress={() => router.navigate('/profil')} />
          </Card>
        </Appear>
      )}

      <T variant="caption" style={{ textAlign: 'center' }}>
        {settings.philosopherIds.length === 0
          ? `Aus ${pool.length} Zitaten aller Philosophen.`
          : `Aus ${pool.length} Zitaten deiner ${settings.philosopherIds.length} ausgewählten Philosophen.`}
      </T>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mark: { width: 44, height: 44 },
  wordmark: { fontFamily: Fonts.rounded, fontSize: 21, letterSpacing: -0.2 },
});
