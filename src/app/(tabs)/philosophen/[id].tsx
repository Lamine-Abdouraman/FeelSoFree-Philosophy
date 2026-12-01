import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { QuoteCard } from '@/components/quote-card';
import { Card, Screen, T, Toggle } from '@/components/ui';
import { getPhilosopher, getPhilosophers, getQuotes } from '@/db/database';
import { togglePhilosopher, useSettings } from '@/lib/settings';

export default function PhilosopherScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const settings = useSettings();
  const philosopher = useMemo(() => getPhilosopher(id), [id]);
  const quotes = useMemo(() => getQuotes([id]), [id]);
  const allIds = useMemo(() => getPhilosophers().map((p) => p.id), []);

  if (!philosopher) {
    return (
      <Screen header>
        <T variant="heading">Philosoph nicht gefunden.</T>
      </Screen>
    );
  }

  const isAll = settings.philosopherIds.length === 0;
  const on = isAll || settings.philosopherIds.includes(id);
  const locked = on && !isAll && settings.philosopherIds.length === 1;

  return (
    <Screen header>
      <Stack.Screen options={{ title: philosopher.name }} />
      <View>
        <T variant="eyebrow">
          {philosopher.tradition} · {philosopher.lifespan}
        </T>
        <T variant="title">{philosopher.name}</T>
      </View>
      <T>{philosopher.bio}</T>

      <Card style={styles.row}>
        <T style={{ flex: 1 }}>In meinen täglichen Zitaten</T>
        <Toggle value={on} disabled={locked} onValueChange={() => togglePhilosopher(id, allIds)} />
      </Card>

      <T variant="eyebrow">{quotes.length} Zitate</T>
      {quotes.map((q) => (
        <QuoteCard key={q.id} quote={q} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
});
