# Describlt

A clean, scalable React Native (Expo + TypeScript) mobile application for creating, organizing, tagging, searching, copying, and sharing descriptions.

## Features

- **CRUD Management**: Create, view, edit, and delete descriptions with title, body, category, and tags.
- **Search, Filter & Sort**: Instant search across titles, content, and tags; filter by category; sort by newest, oldest, or A–Z.
- **Favorites**: Star important descriptions and access them in a dedicated Favorites tab.
- **Copy & Share**: One-tap clipboard copy and native share sheet support.
- **Theming**: System, Light, and Dark mode persisted locally via AsyncStorage.
- **Offline Persistence**: All descriptions and preferences are stored locally with AsyncStorage, seeded with sample data on first launch.

## Project Structure

```text
describlt/
├── app.json
├── babel.config.js
├── index.ts
├── package.json
├── tsconfig.json
├── App.tsx
└── src/
    ├── components/     # Reusable UI primitives (Button, CategoryChip, DescriptionCard, EmptyState, SearchBar)
    ├── constants/      # Category metadata and configuration
    ├── context/        # ThemeContext and DescriptionsContext state providers
    ├── data/           # Initial seed descriptions
    ├── navigation/     # Bottom tabs + native stack navigation and typed params
    ├── screens/        # Home, Detail, Editor, Favorites, and Settings screens
    ├── services/       # AsyncStorage persistence layer
    ├── theme/          # Color palettes, spacing, border radii, and typography tokens
    ├── types/          # Shared TypeScript interfaces and types
    └── utils/          # Date, tag parsing, and word count helpers
```

## Getting Started

```bash
cd describlt
npm install
npm start
```

Run on a specific platform:

```bash
npm run android
npm run ios
npm run web
```

Type-check the project:

```bash
npm run typecheck
```
