# CryptoMastery Private Course

CryptoMastery is a student-friendly crypto learning app built with Next.js (App Router) and React.

It includes a complete guided course for:
- Cryptocurrency foundations
- Binance usage and practical workflows
- Trading, market reading, and risk management
- Psychology assessment and improvement guidance
- Flashcards, quizzes, simulator, FAQs, and certificate flow

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind (project-level setup)

## Project Structure

```text
app/
  page.tsx                              # App entry page
  components/
    crypto/
      CryptoApp.tsx                     # Main course application UI logic
      lib/
        data.ts                         # Course levels, quizzes, FAQs, assessment data
        theme.ts                        # Shared design tokens and style objects
```

## Features

- 7 structured learning levels (Foundations → Pro Concepts)
- Lesson progression with XP tracking
- Flashcards and level quizzes
- Paper trading simulator
- Candlestick and market learning demo
- Psychology readiness assessment
- FAQ section
- Course completion certificate flow

## Getting Started

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Scripts

- `npm run dev` — start local development server
- `npm run lint` — run ESLint checks
- `npm run build` — production build + type checks
- `npm run start` — run production build locally

## Notes

- Content is educational and should not be treated as financial advice.
- Always do your own research before investing or trading.
