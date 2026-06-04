# Paramount Design System — Learning Repo

A personal learning project that rebuilds the **Paramount RX** mobile design system step by step.

Built with **Expo**, **React Native**, **NativeWind v4** (Tailwind), **TypeScript**, and **class-variance-authority**.

## What's included

### Foundations
- Design tokens in `tailwind.config.js` (colors, radius, shadows, gradients)
- Fonts: **Figtree** (headings) + **Manrope** (body)
- `utils/cn.ts` — class name merging helper
- `Typography` — base text component used everywhere

### Components
Button, Tag, Avatar, Skeleton, Input, TextArea, AppSwitch, RadioButton, RadioGroup, Picker, InputOTP, TabBar, SegmentedTabs, StatCard, InfoRow, Accordion, EmptyState, AppModal, Header

### Showcase
Open the app and go to the **Design System** tab to see every component, color, and typography variant.

## Getting started

```bash
npm install
npx expo start
```

- Press `w` for web (fastest for visual checks)
- Press `a` for Android emulator
- Scan QR code with Expo Go on your phone

## Project structure

```
app/
  _layout.tsx          # Font loading + root stack
  global.css           # Tailwind directives
  (tabs)/
    design-system.tsx  # Component showcase screen
components/            # Design system components
constants/             # colorPalette, etc.
utils/cn.ts            # clsx + tailwind-merge
tailwind.config.js     # Design tokens
```

## Connect to your GitHub

1. Create an empty repo on github.com (e.g. `paramount-ds-learning`)
2. Run:

```bash
git remote add origin git@github.com:YOUR_USERNAME/paramount-ds-learning.git
git branch -M main
git push -u origin main
```

## Learning path

1. **Phase 1** — Foundations (tokens, fonts, Typography, showcase)
2. **Phase 2** — One component at a time: read Paramount source → rebuild → test on showcase → commit

Reference app: Paramount company repo (`paramount-mobile-app`).
