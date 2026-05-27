# CryptoPulse

<div align="center">

```
 ██████╗██████╗ ██╗   ██╗██████╗ ████████╗ ██████╗ 
██╔════╝██╔══██╗╚██╗ ██╔╝██╔══██╗╚══██╔══╝██╔═══██╗
██║     ██████╔╝ ╚████╔╝ ██████╔╝   ██║   ██║   ██║
██║     ██╔══██╗  ╚██╔╝  ██╔═══╝    ██║   ██║   ██║
╚██████╗██║  ██║   ██║   ██║        ██║   ╚██████╔╝
 ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝        ╚═╝    ╚═════╝
              ██████╗ ██╗   ██╗██╗     ███████╗███████╗
              ██╔══██╗██║   ██║██║     ██╔════╝██╔════╝
              ██████╔╝██║   ██║██║     ███████╗█████╗  
              ██╔═══╝ ██║   ██║██║     ╚════██║██╔══╝  
              ██║     ╚██████╔╝███████╗███████║███████╗
              ╚═╝      ╚═════╝ ╚══════╝╚══════╝╚══════╝
```

**Your Gateway to Crypto Intelligence**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite)](https://vite.dev)
[![shadcn/ui](https://img.shields.io/badge/shadcn/ui-Components-000000?style=for-the-badge)](https://ui.shadcn.com)
[![Magic UI](https://img.shields.io/badge/Magic_UI-Animated-8B5CF6?style=for-the-badge)](https://magicui.design)
[![React Bits](https://img.shields.io/badge/React_Bits-Effects-EC4899?style=for-the-badge)](https://www.reactbits.dev)

</div>

---

## Overview

CryptoPulse is a modern crypto news & analysis platform built with **3 component libraries** combined into one stunning UI. Features animated backgrounds, interactive cards, real-time ticker, and responsive design — all in a single production-ready build.

## ✨ Features

### 🎨 Three Libraries, One UI
- **shadcn/ui** — Foundation (Button, Card, Badge, Input, Tabs, Avatar, Separator)
- **Magic UI** — Visual effects (MagicCard, ScrollProgress, RainbowButton, Marquee, AnimatedShinyText, NumberTicker)
- **React Bits** — Heavy animation (AuroraBackground, BlurText)

### 📰 Sections
- **Hero** — Aurora animated background + BlurText per-character reveal + Marquee ticker
- **Stats** — NumberTicker with scroll-triggered counting animation
- **Featured** — 2-column MagicCard grid with spotlight hover effect + trending badges
- **Articles** — 3-column grid with category tabs (8 categories)
- **Newsletter** — RainbowButton + AnimatedShinyText
- **Footer** — Marquee market ticker + 4-column link grid

### 🛠 Technical
- ⚡ Vite 6 — instant HMR, 1.75s production build
- 🎭 Dark theme by default with light mode toggle
- 📱 Fully responsive (mobile-first)
- 🔤 TypeScript strict mode
- 📦 272 KB JS + 25 KB CSS (gzipped: 84 KB + 6 KB)

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     CryptoPulse App                      │
├─────────────┬─────────────────┬─────────────────────────┤
│  shadcn/ui  │    Magic UI     │      React Bits         │
│  (7 comps)  │   (6 comps)     │     (2 comps)           │
├─────────────┼─────────────────┼─────────────────────────┤
│ Button      │ MagicCard       │ AuroraBackground        │
│ Card        │ ScrollProgress  │ BlurText                │
│ Badge       │ RainbowButton   │                         │
│ Input       │ Marquee         │                         │
│ Tabs        │ AnimatedShiny   │                         │
│ Avatar      │ NumberTicker    │                         │
│ Separator   │                 │                         │
├─────────────┴─────────────────┴─────────────────────────┤
│              Tailwind CSS + Framer Motion                │
├─────────────────────────────────────────────────────────┤
│                   Vite + TypeScript                      │
└─────────────────────────────────────────────────────────┘
```

## 📸 Screenshots

<div align="center">

| Hero Section | Featured Articles |
|:---:|:---:|
| ![Hero](screenshots/01-hero.png) | ![Featured](screenshots/02-featured.png) |
| **Articles Grid** | **Newsletter + Footer** |
| ![Articles](screenshots/03-articles.png) | ![Footer](screenshots/04-footer.png) |

</div>

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/crowfly22/crypto-pulse.git
cd crypto-pulse

# Install
npm install

# Dev server
npm run dev

# Production build
npm run build
npm run preview
```

## 📁 Project Structure

```
crypto-pulse/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── input.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── avatar.tsx
│   │   │   └── separator.tsx
│   │   ├── magic-ui/        # Magic UI components
│   │   │   ├── magic-card.tsx
│   │   │   ├── scroll-progress.tsx
│   │   │   ├── rainbow-button.tsx
│   │   │   ├── marquee.tsx
│   │   │   ├── animated-shiny-text.tsx
│   │   │   └── number-ticker.tsx
│   │   ├── react-bits/      # React Bits components
│   │   │   ├── aurora-background.tsx
│   │   │   └── blur-text.tsx
│   │   └── sections/        # Page sections
│   │       ├── header.tsx
│   │       ├── hero.tsx
│   │       ├── featured.tsx
│   │       ├── stats.tsx
│   │       ├── articles.tsx
│   │       ├── newsletter.tsx
│   │       └── footer.tsx
│   ├── data/
│   │   └── articles.ts      # Mock data
│   ├── lib/
│   │   └── utils.ts          # cn() utility
│   ├── App.tsx
│   └── main.tsx
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 📚 Component Libraries Used

| Library | Components | Best For |
|---------|-----------|----------|
| [shadcn/ui](https://ui.shadcn.com) | 60+ | Production UI primitives |
| [Magic UI](https://magicui.design) | 70+ | Animated effects & cards |
| [React Bits](https://www.reactbits.dev) | 133 | Heavy animations & 3D |

## 🎯 Key Components Showcase

### MagicCard (Magic UI)
Spotlight hover effect that follows your mouse cursor — creates an interactive gradient glow on card hover.

### BlurText (React Bits)
Per-character blur-to-focus animation triggered on scroll intersection. Each letter animates with a staggered delay.

### AuroraBackground (React Bits)
Multi-layer animated gradient background with radial glows and fade masks — creates a cinematic aurora borealis effect.

### NumberTicker (Magic UI)
Scroll-triggered counting animation with eased interpolation. Counts from 0 to target value when element enters viewport.

### Marquee (Magic UI)
Infinite horizontal scrolling ticker with pause-on-hover support. Used for live market data display.

### RainbowButton (Magic UI)
Animated gradient button with rainbow color cycling — eye-catching CTA for newsletter signup.

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 3
- **Animations**: CSS animations + Intersection Observer
- **Icons**: Lucide React
- **Component Libraries**: shadcn/ui, Magic UI, React Bits

## 📝 License

MIT License

---

<div align="center">

**Built with ❤️ using shadcn/ui + Magic UI + React Bits**

</div>
