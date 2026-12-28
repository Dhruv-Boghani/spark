# Spark: Personal Productivity & Thought Management App

A cross-platform mobile app (Android & iOS) built with **React Native** and **TypeScript** to capture daily tasks, long-term ideas, and random curiosities in one distraction-free place.

## Core Sections

- **Daily Tasks:** Actionable items to complete today, with completion toggles and deletion.
- **Ideas & Goals:** Long-term project concepts and ambitions saved without deadline pressure.
- **Curiosity:** Unfamiliar words, questions, and topics to explore later, with an explored toggle and deletion.

## Tech Stack

- **Framework:** React Native `0.89.1` (React `19.3.0`)
- **Language:** TypeScript
- **Local Storage:** `@react-native-async-storage/async-storage`
- **UI Architecture:** Atomic Design System (`Atoms`, `Molecules`, `Organisms`, `Templates`, `Screens`)

## Project Structure

```text
App/
├── App.tsx                       # App shell with EntriesProvider and bottom TabBar
└── src/
    ├── theme/tokens.ts           # Central colors, spacing, radii, typography
    ├── types/entry.ts            # Entry and EntryCategory types
    ├── storage/entryStorage.ts   # AsyncStorage persistence helpers
    ├── state/EntriesContext.tsx  # CRUD state management
    ├── components/
    │   ├── atoms/                # AppText, AppButton, AppInput, Checkbox, IconButton, Divider
    │   ├── molecules/            # QuickAddBar, ListRow, EmptyState
    │   ├── organisms/            # Header, EntryList, TabBar
    │   └── templates/            # SectionScreenTemplate
    └── screens/                  # TasksScreen, IdeasScreen, CuriosityScreen
```

## Getting Started

1. Move into the app directory:

```bash
cd App
```

2. Install dependencies:

```bash
npm install
```

3. For iOS (macOS only), install CocoaPods:

```bash
cd ios && pod install && cd ..
```

4. Start Metro bundler:

```bash
npm start
```

5. Run on Android or iOS:

```bash
npm run android
# or
npm run ios
```

## Checks

Run from inside `App/`:

```bash
npx tsc --noEmit
npm run lint
npm test
```
