import { useMemo, useRef, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { QuoteCard } from '@/components/quote-card';
import { Appear, Button, Card, Chip, PressableScale, T } from '@/components/ui';
import { BottomTabInset, Fonts, MaxContentWidth, Spacing, TopTabInset } from '@/constants/theme';
import type { Quote, Theme } from '@/data/quotes';
import { getPhilosophers, getQuotes, getSchools } from '@/db/database';
import { useTheme } from '@/hooks/use-theme';
import { THEME_LABELS, findAdvice, findByTheme, type Match } from '@/lib/matcher';
import { COMMON_THEMES, MENTOR_ASK_BACK, MENTOR_CRISIS, MENTOR_EXHAUSTED, MENTOR_FALLBACK, MENTOR_GUIDE } from '@/lib/mentor';
import { updateSettings, useSettings } from '@/lib/settings';

type NewMessage =
  | { from: 'user'; text: string }
  | { from: 'mentor'; text: string; quote?: Quote; themes?: Theme[]; question?: string; choices?: Theme[]; crisis?: boolean };
type Message = NewMessage & { id: number };

const EXAMPLES = [
  'Ich habe Angst vor meiner Prüfung nächste Woche.',
  'Mein Chef hat mich vor allen kritisiert und ich bin wütend.',
  'Ich schiebe alles auf und komme nicht in die Gänge.',
  'Meine Beziehung ist zu Ende und ich fühle mich allein.',
  'Ich vergleiche mich ständig mit anderen auf Instagram.',
];

function MentorAvatar() {
  const theme = useTheme();
  return (
    <View style={[styles.avatar, { backgroundColor: theme.backgroundElement, borderColor: theme.border }]}>
      <Image source={require('@/assets/images/mark.png')} style={{ width: 26, height: 26 }} accessibilityIgnoresInvertColors />
    </View>
  );
}

/** Shown instead of a quote when someone writes about ending their life. German helplines, free and 24/7. */
function CrisisCard() {
  const theme = useTheme();
  return (
    <Card style={{ borderColor: theme.danger, borderWidth: 1.5 }}>
      <T variant="heading">Telefonseelsorge – rund um die Uhr, anonym und kostenlos</T>
      <Button label="Anrufen: 0800 111 0 111" onPress={() => Linking.openURL('tel:08001110111')} />
      <Button label="Anrufen: 0800 111 0 222" kind="secondary" onPress={() => Linking.openURL('tel:08001110222')} />
      <Button label="Chat & E-Mail: online.telefonseelsorge.de" kind="secondary" onPress={() => Linking.openURL('https://online.telefonseelsorge.de')} />
      <T variant="caption">
        In akuter Gefahr: Notruf 112. Österreich: Telefonseelsorge 142 · Schweiz: Die Dargebotene Hand 143.
      </T>
    </Card>
  );
}

export default function MentorScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { mentorSchool } = useSettings();
  const schools = useMemo(() => getSchools(), []);
  const philosophers = useMemo(() => getPhilosophers(), []);
  const school = schools.find((s) => s.id === mentorSchool) ?? null;

  const pool = useMemo(() => {
    if (!mentorSchool) return getQuotes();
    return getQuotes(philosophers.filter((p) => p.schoolId === mentorSchool).map((p) => p.id));
  }, [mentorSchool, philosophers]);

  const greeting = school
    ? `Ich spreche heute mit der Stimme der ${school.name === 'Stoa' ? 'Stoiker' : `Denker aus „${school.name}“`}. ${school.description} Was beschäftigt dich?`
    : 'Ich bin dein Mentor – mit der Weisheit von über 50 Philosophinnen und Philosophen aus 2500 Jahren. Erzähl mir, was dich beschäftigt.';

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const nextId = useRef(1);
  const [pending, setPending] = useState<{ matches: Match[]; themes: Theme[]; shown: number } | null>(null);
  const scroller = useRef<ScrollView>(null);

  const push = (...add: NewMessage[]) =>
    setMessages((prev) => [...prev, ...add.map((m) => ({ ...m, id: nextId.current++ }))]);

  function mentorReply(match: Match, themes: Theme[], first: boolean) {
    const guide = MENTOR_GUIDE[match.themes[0] ?? themes[0]];
    const name = philosophers.find((p) => p.id === match.quote.philosopherId)?.name ?? '';
    push({
      from: 'mentor',
      text: first ? `${guide.intro} Hör, was ${name} dazu sagt:` : `Eine andere Perspektive – von ${name}:`,
      quote: match.quote,
      themes: match.themes,
      question: first ? guide.question : undefined,
    });
  }

  function send(raw = input) {
    const text = raw.trim();
    if (!text) return;
    setInput('');
    push({ from: 'user', text });
    const result = findAdvice(text, pool, 5);
    if (result.crisis) {
      setPending(null);
      push({ from: 'mentor', text: MENTOR_CRISIS, crisis: true });
      return;
    }
    // Unsure what it's about: ask back with topic buttons instead of guessing (or falling silent).
    const choices = [...new Set([...result.themes, ...COMMON_THEMES])].slice(0, 6);
    if (result.matches.length === 0) {
      setPending(null);
      push({ from: 'mentor', text: MENTOR_FALLBACK, choices });
      return;
    }
    if (!result.confident) {
      setPending(null);
      push({ from: 'mentor', text: MENTOR_ASK_BACK, choices });
      return;
    }
    setPending({ matches: result.matches, themes: result.themes, shown: 1 });
    mentorReply(result.matches[0], result.themes, true);
  }

  function pickTheme(topic: Theme) {
    push({ from: 'user', text: `Es geht um: ${THEME_LABELS[topic]}`});
    const matches = findByTheme(topic, pool, `topic-${nextId.current}`, 5);
    if (matches.length === 0) {
      setPending(null);
      push({ from: 'mentor', text: MENTOR_EXHAUSTED });
      return;
    }
    setPending({ matches, themes: [topic], shown: 1 });
    mentorReply(matches[0], [topic], true);
  }

  function anotherPerspective() {
    const p = pending;
    if (!p) return;
    if (p.shown >= p.matches.length) {
      setPending(null);
      push({ from: 'mentor', text: MENTOR_EXHAUSTED });
      return;
    }
    mentorReply(p.matches[p.shown], p.themes, false);
    setPending({ ...p, shown: p.shown + 1 });
  }

  const lastIsMentorQuote = messages.at(-1)?.from === 'mentor' && pending !== null;

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: theme.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        ref={scroller}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scroller.current?.scrollToEnd({ animated: true })}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + TopTabInset + Spacing.four }]}>
        <View style={styles.column}>
          <View>
            <T variant="eyebrow">Dein Mentor</T>
            <T variant="title">Was beschäftigt dich?</T>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            <Chip label="Alle Weisen" selected={!mentorSchool} onPress={() => updateSettings({ mentorSchool: null })} />
            {schools.map((s) => (
              <Chip key={s.id} label={s.name} selected={mentorSchool === s.id} onPress={() => updateSettings({ mentorSchool: s.id })} />
            ))}
          </ScrollView>

          <Appear key={mentorSchool ?? 'alle'} style={styles.mentorRow}>
            <MentorAvatar />
            <View style={[styles.bubble, styles.mentorBubble, { backgroundColor: theme.backgroundElement, borderColor: theme.border }]}>
              <T>{greeting}</T>
            </View>
          </Appear>

          {messages.length === 0 && (
            <Appear index={1} style={{ gap: 8 }}>
              <T variant="eyebrow">Zum Beispiel</T>
              <View style={styles.wrap}>
                {EXAMPLES.map((e) => (
                  <Chip key={e} label={e} onPress={() => send(e)} />
                ))}
              </View>
            </Appear>
          )}

          {messages.map((m) =>
            m.from === 'user' ? (
              <Appear key={m.id} style={styles.userRow}>
                <View style={[styles.bubble, { backgroundColor: theme.accent }]}>
                  <Text style={{ color: theme.onAccent, fontSize: 16, lineHeight: 22 }}>{m.text}</Text>
                </View>
              </Appear>
            ) : (
              <Appear key={m.id} style={{ gap: 10 }}>
                <View style={styles.mentorRow}>
                  <MentorAvatar />
                  <View style={[styles.bubble, styles.mentorBubble, { backgroundColor: theme.backgroundElement, borderColor: theme.border }]}>
                    <T>{m.text}</T>
                  </View>
                </View>
                {m.quote && (
                  <QuoteCard
                    quote={m.quote}
                    footer={
                      m.themes?.length ? (
                        <T variant="caption">Passt zu: {m.themes.map((t) => THEME_LABELS[t]).join(' · ')}</T>
                      ) : undefined
                    }
                  />
                )}
                {m.question && (
                  <View style={[styles.question, { borderLeftColor: theme.accent }]}>
                    <T variant="eyebrow">Frag dich</T>
                    <T style={{ fontFamily: Fonts.quoteItalic, fontSize: 20, lineHeight: 27 }}>{m.question}</T>
                  </View>
                )}
                {m.choices && (
                  <View style={styles.wrap}>
                    {m.choices.map((c) => (
                      <Chip key={c} label={THEME_LABELS[c]} onPress={() => pickTheme(c)} />
                    ))}
                  </View>
                )}
                {m.crisis && <CrisisCard />}
              </Appear>
            ),
          )}

          {lastIsMentorQuote && (
            <Appear style={{ alignSelf: 'flex-start' }}>
              <Chip label="Andere Perspektive ↻" onPress={anotherPerspective} />
            </Appear>
          )}
        </View>
      </ScrollView>

      <View
        style={[
          styles.inputBar,
          { backgroundColor: theme.background, borderTopColor: theme.border, paddingBottom: insets.bottom + BottomTabInset + 8 },
        ]}>
        <View style={[styles.column, styles.inputRow]}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Schreib deinem Mentor …"
            placeholderTextColor={theme.textSecondary}
            multiline
            // Web: Enter sendet, Shift+Enter macht eine neue Zeile.
            onKeyPress={(e) => {
              const ev = e.nativeEvent as { key: string; shiftKey?: boolean };
              if (Platform.OS === 'web' && ev.key === 'Enter' && !ev.shiftKey) {
                e.preventDefault();
                if (input.trim()) send();
              }
            }}
            accessibilityLabel="Nachricht an deinen Mentor"
            style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement, borderColor: theme.border }]}
          />
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Senden"
            disabled={!input.trim()}
            onPress={() => send()}
            style={[styles.send, { backgroundColor: theme.accent, opacity: input.trim() ? 1 : 0.4 }]}>
            <Text style={{ color: theme.onAccent, fontSize: 20 }}>↑</Text>
          </PressableScale>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: Spacing.three, paddingBottom: Spacing.four, flexGrow: 1 },
  column: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', gap: Spacing.three },
  chips: { gap: 8, paddingRight: Spacing.three },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  avatar: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  mentorRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  userRow: { alignItems: 'flex-end' },
  bubble: { maxWidth: '85%', borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
  mentorBubble: { flexShrink: 1, borderWidth: StyleSheet.hairlineWidth, borderTopLeftRadius: 6 },
  question: { borderLeftWidth: 3, paddingLeft: 14, paddingVertical: 4, gap: 4, marginLeft: 4 },
  inputBar: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 10, paddingHorizontal: Spacing.three },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  input: { flex: 1, minHeight: 46, maxHeight: 120, borderRadius: 23, borderWidth: 1, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, fontSize: 16 },
  send: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
});
