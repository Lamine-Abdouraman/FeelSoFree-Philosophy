// Web preview only: scheduled local notifications exist on iOS and Android, not in the browser.
export const notificationsSupported = false;

export async function requestPermission() {
  return false;
}

export async function rescheduleDailyQuotes() {
  return 0;
}

export async function scheduledCount() {
  return 0;
}

export async function sendTestNotification() {
  return false;
}

export function useLastNotificationResponse(): { notification: { request: { content: { data: unknown } } } } | null | undefined {
  return undefined;
}
