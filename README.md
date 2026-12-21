# SpineApp 📖

Een mobiele boekentracker in React Native met Expo. Hou bij wat je leest, wat je gelezen hebt en wat je nog wil lezen, schrijf reviews en exporteer je leeslijst als PDF.

Individueel project voor het vak **Webframeworks** (Graduaat Programmeren, AP Hogeschool, 2026–2027).

## Functionaliteit

- **Account:** registreren en inloggen met e-mail en wachtwoord (Supabase Auth). Elke gebruiker ziet alleen zijn eigen boeken.
- **Bibliotheek:** al je boeken met cover, filteren op status (_to read_, _reading_, _read_), sorteren op datum, titel, auteur of aantal pagina's, en naar beneden trekken om te herladen
- **Zoeken:** boeken zoeken via de [Open Library API](https://openlibrary.org/developers/api) op titel, auteur of ISBN, en met één tik toevoegen (dubbele boeken worden geweigerd)
- **Scannen:** de barcode (ISBN) achteraan een boek scannen met de camera en het boek meteen toevoegen
- **Boekdetail:** status wijzigen, je huidige pagina bijhouden, een eigen cover kiezen, het boek als favoriet markeren of verwijderen
- **Reviews:** een score (1–5 sterren) en tekst per boek, achteraf aan te passen
- **Profiel:** een jaarlijks leesdoel met het aantal gelezen boeken dit jaar, je recent bekeken boeken en een dagelijkse leesherinnering
- **PDF-export:** de lijst die je op dat moment ziet (met filter en sortering) afdrukken of opslaan als PDF

## Tech stack

| Onderdeel     | Technologie                               |
| ------------- | ----------------------------------------- |
| Framework     | React Native + Expo SDK 58 (TypeScript)   |
| Navigatie     | Expo Router (native tabs + stack + modal) |
| Styling       | NativeWind v4 (Tailwind CSS)              |
| Backend       | Supabase (Auth, Postgres, Storage)        |
| Lokale opslag | AsyncStorage                              |
| Externe API   | Open Library                              |

### Waar staat welke data?

| Data                                                                        | Opslag                                                                              |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Boeken en reviews                                                           | Supabase-databank (tabellen `books` en `reviews`, beveiligd met Row Level Security) |
| Eigen covers                                                                | Supabase Storage (bucket `covers`, één map per gebruiker)                           |
| Instellingen (leesdoel, sortering, herinnering, favorieten, recent bekeken) | AsyncStorage op het toestel                                                         |

### Expo-features

| Feature       | Package              | Gebruik in de app                                     |
| ------------- | -------------------- | ----------------------------------------------------- |
| Camera        | `expo-camera`        | Barcode (EAN-13 / ISBN) van een boek scannen          |
| ImagePicker   | `expo-image-picker`  | Eigen boekcover kiezen uit je fotobibliotheek         |
| Notifications | `expo-notifications` | Dagelijkse leesherinnering op een tijdstip naar keuze |
| Print         | `expo-print`         | Je boekenlijst als PDF afdrukken of opslaan           |

**Permissies:**

- **Camera:** de app vraagt toestemming op het scanscherm. Is ze geweigerd, dan verschijnt er uitleg in plaats van de camera.
- **Meldingen:** de app vraagt toestemming zodra je de herinnering aanzet. Weiger je, dan blijft de herinnering uit en krijg je een melding.
- **Fotobibliotheek:** geen toestemming nodig, omdat iOS de systeemkiezer gebruikt.

## Schermen

| Scherm                 | Bestand                         |
| ---------------------- | ------------------------------- |
| Inloggen / registreren | `src/app/login.tsx`             |
| Bibliotheek            | `src/app/(tabs)/index.tsx`      |
| Zoeken & toevoegen     | `src/app/(tabs)/search.tsx`     |
| Profiel & instellingen | `src/app/(tabs)/profile.tsx`    |
| Scanner (modal)        | `src/app/scan.tsx`              |
| Boekdetail             | `src/app/books/[id].tsx`        |
| Review schrijven       | `src/app/books/[id]/review.tsx` |

## Projectstructuur

```
src/
  app/          Schermen en navigatie (Expo Router)
  components/   Herbruikbare componenten (BookCard, StatusFilter, SortPicker, StarRating, AppButton, ...)
  context/      AuthContext, BooksContext en SettingsContext
  services/     Open Library, AsyncStorage, notificaties en PDF-export
  constants/    Kleuren van de app
types/          TypeScript-types en interfaces (Book, Review, Settings, ...)
supabase/       Supabase-client, queries, storage en SQL-scripts
```

## Aan de slag

### Vereisten

- [Node.js](https://nodejs.org/) (LTS)
- De app **Expo Go** op je smartphone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- Een (gratis) [Supabase](https://supabase.com/)-project

### Installatie

```bash
git clone https://github.com/DimitrijeIvanovic/SpineApp.git
cd SpineApp
npm install
```

### Omgevingsvariabelen

Maak een bestand `.env` in de root van het project:

```
EXPO_PUBLIC_SUPABASE_URL=https://<jouw-project>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<jouw-publishable-key>
```

Je vindt beide waarden in het Supabase-dashboard onder **Project Settings → API**. Het bestand `.env` staat in `.gitignore` en wordt niet mee gecommit.

### Supabase instellen

1. Voer in de **SQL Editor** van Supabase `supabase/schema.sql` uit. Dat maakt de tabellen `books` en `reviews` aan, met hun policies.
2. Voer daarna `supabase/storage.sql` uit. Dat maakt de bucket `covers` aan voor eigen covers, met zijn policies.
3. Zet onder **Authentication → Sign In / Providers → Email** de optie **Confirm email** uit, zodat je meteen kunt inloggen na het registreren.

### Starten

```bash
npx expo start
```

Scan de QR-code met de camera-app (iOS) of met Expo Go (Android). Je gsm en computer moeten op hetzelfde netwerk zitten.

## Gebruik van AI

Volgens de projectopdracht mag AI alleen voor bepaalde onderdelen gebruikt worden. In deze repo:

| Met AI                                                                                                               | Zonder AI                                                 |
| -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Projectvoorstel en wireframes                                                                                        | Routing en navigatie (`src/app/`)                         |
| Supabase-verbinding: client, queries, storage en SQL (`supabase/`)                                                   | Lijsten, componenten en hun logica                        |
| Styling: NativeWind-classes, `tailwind.config.js`, `AppButton`, `src/constants/colors.ts` en de CSS van de PDF-tabel | State, hooks en contexts (`src/context/`)                 |
|                                                                                                                      | AsyncStorage en Expo-features (`src/services/`, schermen) |
|                                                                                                                      | TypeScript-types en de rest van de code                   |

Commits met AI-gegenereerde code beginnen met `[AI]`.

## Auteur

**Dimitrije Ivanovic** · [GitHub](https://github.com/DimitrijeIvanovic) · [Portfolio](https://dimitrije-portfolio.mooo.com)
