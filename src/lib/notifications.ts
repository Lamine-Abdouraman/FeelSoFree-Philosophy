// Daily quote notifications, scheduled locally on the device – no push server needed.
// A repeating DAILY trigger would show the same text every day, so instead we schedule
// one DATE notification per day for the next SCHEDULE_DAYS days, each with its own quote,
// and top the window up whenever the app is opened or settings change.
// (iOS allows at most 64 pending local notifications.)
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { Platform } from 'react-native';

import { getPhilosophers, getQuotes } from '@/db/database';
import { bySchool, quoteForDay } from '@/lib/daily';
import { APP_NAME } from '@/constants/app';
import { getSettings, subscribeSettings } from '@/lib/settings';

type NotificationsModule = typeof import('expo-notifications');

// Expo Go on Android (SDK 53+) no longer ships expo-notifications – merely importing it throws.
// Load it lazily so the rest of the app still runs there; a development build has it.
export const isExpoGoAndroid =
  Platform.OS === 'android' && Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

// eslint-disable-next-line @typescript-eslint/no-require-imports -- must not load in Expo Go on Android
const N: NotificationsModule | null = isExpoGoAndroid ? null : require('expo-notifications');

export const notificationsSupported = N !== null;

const CHANNEL_ID = 'daily-quote';
const SCHEDULE_DAYS = 30;

N?.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

async function ensureChannel(n: NotificationsModule) {
  if (Platform.OS !== 'android') return;
  await n.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Tägliches Zitat',
    importance: n.AndroidImportance.DEFAULT,
  });
}

/** Asks for permission if needed. Resolves to whether notifications may be shown. */
export async function requestPermission() {
  if (!N) return false;
  await ensureChannel(N);
  const current = await N.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const next = await N.requestPermissionsAsync();
  return next.granted;
}

// Runs are chained so two quick setting changes can't interleave and double-schedule.
let queue: Promise<number> = Promise.resolve(0);

export function rescheduleDailyQuotes() {
  queue = queue.catch(() => 0).then(schedule);
  return queue;
}

/** Number of pending daily notifications, after any running reschedule has finished. */
export async function scheduledCount() {
  await queue.catch(() => 0);
  if (!N) return 0;
  const all = await N.getAllScheduledNotificationsAsync();
  return all.length;
}

// Time, on/off and philosopher choice all live in settings – re-plan whenever they change.
subscribeSettings(() => {
  rescheduleDailyQuotes().catch(() => {});
});

async function schedule() {
  if (!N) return 0;
  await N.cancelAllScheduledNotificationsAsync();
  const settings = getSettings();
  if (!settings.enabled) return 0;
  if (!(await N.getPermissionsAsync()).granted) return 0;
  await ensureChannel(N);

  const pool = getQuotes(settings.philosopherIds);
  const philosophers = getPhilosophers();
  const names = new Map(philosophers.map((p) => [p.id, p.name]));
  const school = bySchool(philosophers);
  const now = new Date();
  let scheduled = 0;

  for (let i = 0; i <= SCHEDULE_DAYS && scheduled < SCHEDULE_DAYS; i++) {
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, settings.hour, settings.minute);
    if (at <= now) continue;
    const quote = quoteForDay(pool, at, school);
    if (!quote) break;
    await N.scheduleNotificationAsync({
      content: {
        title: names.get(quote.philosopherId) ?? APP_NAME,
        body: quote.text,
        data: { quoteId: quote.id },
      },
      trigger: { type: N.SchedulableTriggerInputTypes.DATE, date: at, channelId: CHANNEL_ID },
    });
    scheduled++;
  }
  return scheduled;
}

export async function sendTestNotification() {
  if (!N || !(await requestPermission())) return false;
  const pool = getQuotes(getSettings().philosopherIds);
  const quote = pool[Math.floor(Math.random() * pool.length)];
  if (!quote) return false;
  const name = getPhilosophers().find((p) => p.id === quote.philosopherId)?.name ?? APP_NAME;
  await N.scheduleNotificationAsync({
    content: { title: name, body: quote.text, data: { quoteId: quote.id } },
    trigger: { type: N.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, channelId: CHANNEL_ID },
  });
  return true;
}

const noResponse = () => undefined;

/** `N` never changes at runtime, so picking the hook once keeps the rules of hooks intact. */
export const useLastNotificationResponse: () => ReturnType<NotificationsModule['useLastNotificationResponse']> | undefined =
  N ? N.useLastNotificationResponse : noResponse;
