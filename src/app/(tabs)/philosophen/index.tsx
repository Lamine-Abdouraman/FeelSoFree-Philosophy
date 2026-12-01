import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button, Card, Screen, T, Toggle } from '@/components/ui';
import { getPhilosophers, getSchools } from '@/db/database';
import { useTheme } from '@/hooks/use-theme';
import { setPhilosophersSelected, togglePhilosopher, updateSettings, useSettings } from '@/lib/settings';

export default function PhilosophersScreen() {
  const theme = useTheme();
  const settings = useSettings();
  const schools = useMemo(() => getSchools(), []);
  const philosophers = useMemo(() => getPhilosophers(), []);
  const allIds = philosophers.map((p) => p.id);
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  const isAll = settings.philosopherIds.length === 0;
  const isOn = (id: string) => isAll || settings.philosopherIds.includes(id);
  const selectedCount = isAll ? philosophers.length : settings.philosopherIds.length;

  function toggleOpen(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <Screen>
      <View>
        <T variant="eyebrow">Denkschulen</T>
        <T variant="title">Philosophen</T>
      </View>
      <T variant="caption">
        Wähle ganze Denkschulen oder einzelne Philosophen, von denen du deine täglichen Zitate bekommen möchtest.
      </T>

      <View style={styles.summary}>
        <T variant="caption" style={{ flex: 1 }}>
          {isAll ? `Alle ${philosophers.length} Philosophen ausgewählt` : `${selectedCount} von ${philosophers.length} ausgewählt`}
        </T>
        {!isAll && (
          <View>
            <Button label="Alle wählen" kind="secondary" onPress={() => updateSettings({ philosopherIds: [] })} />
          </View>
        )}
      </View>

      {schools.map((school) => {
        const members = philosophers.filter((p) => p.schoolId === school.id);
        const memberIds = members.map((p) => p.id);
        const onCount = members.filter((p) => isOn(p.id)).length;
        const quoteCount = members.reduce((sum, p) => sum + p.quoteCount, 0);
        // Turning off a school is refused when it holds the entire remaining selection.
        const schoolLocked = onCount > 0 && onCount === selectedCount;
        const expanded = open.has(school.id);

        return (
          <Card key={school.id} style={{ gap: 12 }}>
            <View style={styles.row}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded }}
                accessibilityLabel={`${school.name}, ${expanded ? 'zuklappen' : 'aufklappen'}`}
                onPress={() => toggleOpen(school.id)}
                style={({ pressed }) => [styles.info, { opacity: pressed ? 0.6 : 1 }]}>
                <T variant="heading">
                  {school.name} <T style={{ color: theme.accent }}>{expanded ? '▾' : '▸'}</T>
                </T>
                <T variant="caption">
                  {school.period} · {members.length} Philosophen · {quoteCount} Zitate
                </T>
              </Pressable>
              <Toggle
                accessibilityLabel={`Alle Zitate der Schule ${school.name}`}
                value={onCount > 0}
                disabled={schoolLocked}
                onValueChange={(on) => setPhilosophersSelected(memberIds, on, allIds)}
              />
            </View>

            {expanded && (
              <>
                <T variant="caption">{school.description}</T>
                {onCount > 0 && onCount < members.length && (
                  <T variant="caption" style={{ color: theme.accent }}>
                    {onCount} von {members.length} ausgewählt
                  </T>
                )}
                {members.map((p) => {
                  const on = isOn(p.id);
                  const locked = on && selectedCount === 1;
                  return (
                    <View key={p.id} style={[styles.row, styles.member, { borderTopColor: theme.border }]}>
                      <View style={styles.info}>
                        <Link href={{ pathname: '/philosophen/[id]', params: { id: p.id } }} asChild>
                          <Pressable accessibilityRole="link" style={({ pressed }) => ({ gap: 2, opacity: pressed ? 0.6 : 1 })}>
                            <T style={{ fontWeight: '600' }}>{p.name}</T>
                            <T variant="caption">
                              {p.tradition} · {p.lifespan} · {p.quoteCount} {p.quoteCount === 1 ? 'Zitat' : 'Zitate'}
                            </T>
                          </Pressable>
                        </Link>
                      </View>
                      <Toggle
                        accessibilityLabel={`Zitate von ${p.name} erhalten`}
                        value={on}
                        disabled={locked}
                        onValueChange={() => togglePhilosopher(p.id, allIds)}
                      />
                    </View>
                  );
                })}
              </>
            )}
          </Card>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  info: { flex: 1, gap: 2 },
  member: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 12 },
});
