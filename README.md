# Feel So Free – philosophy

Expo-App (iOS & Android) mit einem Zitat pro Tag aus 337 Zitaten von 51 Philosophen in sechs Denkschulen:
Stoa, Antikes Griechenland, Östliche Weisheit, Renaissance & Aufklärung, 19. und 20. Jahrhundert.

➡️ **[Live-Demo im Browser öffnen](https://lamine-abdouraman.github.io/FeelSoFree-Philosophy/)** – die Web-Version wird bei jedem Push automatisch neu gebaut (GitHub Actions → GitHub Pages).

<p align="center">
  <img src="docs/screenshots/heute.png" width="200" alt="Heute: Zitat des Tages auf der Pergamentrolle">
  <img src="docs/screenshots/mentor.png" width="200" alt="Mentor-Chat">
  <img src="docs/screenshots/philosophen.png" width="200" alt="Philosophen und Denkschulen auswählen">
  <img src="docs/screenshots/profil.png" width="200" alt="Profil mit Avatar, Akzentfarbe und Dunkelmodus">
</p>

## Funktionen

- **Heute** – Zitat des Tages auf einer Pergamentrolle, die sich animiert entrollt; die Tage wechseln reihum durch die Denkschulen.
- **Mentor** – Chat: Problem schildern, der Mentor antwortet mit Einordnung, passendem Zitat und einer Frage zum Nachdenken. Wählbar: alle Weisen oder eine Denkschule.
- **Philosophen** – ganze Denkschulen oder einzelne Philosophen für die täglichen Zitate auswählen; Kurzbiografien.
- **Profil** – Name, Avatar, Akzentfarbe, Hell/Dunkel, Schriftgröße, Favoriten und Motto, tägliche Mitteilung, Einladungscode, Konto.
- **Teilen** – jedes geteilte Zitat enthält eine Einladung mit Link und persönlichem Code.
- **Konto (optional)** – Anmeldung per E-Mail über Supabase; Profil, Favoriten und Einstellungen werden synchronisiert. Ohne Konto läuft alles lokal.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `src/data/quotes.ts` | Die Zitatsammlung: Schulen, Philosophen, Zitate mit Quellenangabe und Themen-Tags. Nach Änderungen `DATA_VERSION` erhöhen. |
| `src/db/database.ts` | SQLite-Datenbank (`expo-sqlite`), wird beim ersten Start aus `quotes.ts` befüllt. |
| `src/lib/settings.ts` | Einstellungen und Profil (lokal gespeichert). |
| `src/lib/account.ts`, `src/lib/supabase.ts` | Anmeldung und Cloud-Sync des Profils. |
| `supabase/schema.sql` | Tabelle `profiles`, Row Level Security, Funktionen für Einladungen und Konto-Löschung. |
| `src/lib/invite.ts` | Einladungstext und -link beim Teilen. |
| `src/lib/mentor.ts`, `src/lib/matcher.ts` | Mentor: Schlüsselwörter → Themen → Zitate, plus Einordnung und Rückfrage je Thema. |
| `src/lib/notifications.ts`, `src/lib/daily.ts` | Tägliche lokale Mitteilungen (30 Tage im Voraus), Zitat des Tages. |
| `src/components/parchment-scroll.tsx` | Die Pergamentrolle mit Entroll-Animation (Reanimated). |
| `scripts/make-icons.py`, `scripts/make-parchment.py` | Erzeugen App-Icons aus dem Logo bzw. die Pergament-Textur. |

## Konto-Funktion einrichten (Supabase)

1. Auf [supabase.com](https://supabase.com) ein kostenloses Projekt anlegen.
2. **SQL Editor → New query**: Inhalt von `supabase/schema.sql` einfügen und **Run**.
3. **Project Settings → API Keys**: Project URL und Publishable Key kopieren.
4. `.env.example` nach `.env.local` kopieren und beide Werte eintragen (für Builds zusätzlich in `eas.json` unter `env`).
5. Optional zum Testen: **Authentication → Sign In / Providers → Email → „Confirm email“** ausschalten, dann ist man nach der Registrierung sofort angemeldet.

Ohne diese Werte läuft die App im Gast-Modus – alles funktioniert, nur ohne Sync.

## Starten

```bash
npm install
npx expo start --web
```

Für Android wird eine installierte App gebraucht (Expo Go auf Android unterstützt keine Mitteilungen):

```bash
npx eas-cli@latest build --profile preview --platform android
```
