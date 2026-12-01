import { Share } from 'react-native';

import { APP_NAME } from '@/constants/app';
import type { Quote } from '@/data/quotes';
import { getSettings } from '@/lib/settings';

// Placeholder until the app is in the stores: the future Play Store page of this package.
// Set EXPO_PUBLIC_INVITE_URL (e.g. a landing page that links to both stores) to override.
const BASE_URL =
  process.env.EXPO_PUBLIC_INVITE_URL || 'https://play.google.com/store/apps/details?id=com.lamine.stoa';

/** Invite link carrying the sender's code (Play Store passes `referrer` through to the app). */
export function inviteLink() {
  const code = getSettings().inviteCode;
  const sep = BASE_URL.includes('?') ? '&' : '?';
  const param = BASE_URL.includes('play.google.com') ? `referrer=${encodeURIComponent(`invite=${code}`)}` : `invite=${code}`;
  return `${BASE_URL}${sep}${param}`;
}

function inviteText() {
  const { inviteCode } = getSettings();
  return (
    `Jeden Tag ein Gedanke der großen Philosophen – von Seneca bis Laozi. ` +
    `Hol dir ${APP_NAME}: ${inviteLink()}\n` +
    `Mein Einladungscode: ${inviteCode}`
  );
}

export function shareQuote(quote: Quote, philosopherName: string) {
  return Share.share({
    message: `„${quote.text}“\n— ${philosopherName}, ${quote.source}\n\n${inviteText()}`,
  });
}

export function shareInvite() {
  const name = getSettings().displayName.trim();
  return Share.share({
    message: `${name ? `${name} lädt dich ein: ` : ''}${inviteText()}`,
  });
}
