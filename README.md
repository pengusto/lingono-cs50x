<picture>
  <source media="(prefers-color-scheme: dark)" srcset="readme-assets/pengusto-banner-dark.jpg">
  <img src="readme-assets/pengusto-banner-light.jpg" alt="Penguin banner for Lingono" width="100%">
</picture>

# Lingono

## What is this?

A small app for learning Japanese words. It shows a word, you type the English meaning, and it tells you right away whether you were correct.

- Words you find hard come back sooner, words you know come back later
- Three ready-made sets: basic vocabulary, useful phrases and irregular verbs

## Technical details

#### Description:

Lingono is a small Japanese-to-English vocabulary app. A learner sees a Japanese word written in kana, types the English answer, and gets feedback immediately. The app then decides when that card should appear again.

I built Lingono because I prefer recall-based language practice to recognizing an answer in a list of choices. The project stays focused on the review loop. It has three seeded decks: Basic Vocabulary, Useful Phrases, and Irregular Verbs. There is one learner, with no accounts, deck editors, imports, or public decks.

## How it works

The dashboard shows each deck, the number of cards due, the total number of cards, and the average level. A review session loads the next card whose `next_review_at` is due. The learner types an answer and submits the form. Lingono shows whether the answer was accepted, the correct answer, an example, the level change, and the next review interval.

Answer checking is deliberately predictable. Input is lowercased, trimmed, collapsed to single spaces, and stripped of final sentence punctuation. The normalized input is then compared with the card's main answer and any explicitly accepted alternatives. For example, both “thank you” and “thanks” can be stored for the same card. I chose this over fuzzy matching because a learner should be able to understand why an answer was accepted or rejected.

The spaced-repetition part uses ten levels. A correct answer moves a card up one level, and an incorrect answer moves it down one level, with both values clamped between 1 and 10. The first level waits four hours before the next review. Level 10 waits four months.

## Implementation

The application uses SvelteKit, TypeScript, Tailwind CSS, SQLite, and `better-sqlite3`. SvelteKit handles routing, server-side loading, and form actions. The database is accessed through plain SQL so the relationships and updates remain visible.

The main database tables are `decks`, `cards`, `card_answers`, `progress`, and `reviews`. A deck contains cards, a card can have several accepted answers, each card has one current progress row, and every submitted review is kept in the review history. The current state and the history are separate on purpose: `progress` answers “what should happen next?”, while `reviews` answers “what happened before?”.

`src/lib/server/db.ts` creates the SQLite connection and schema. `src/lib/server/seed-data.ts` contains the decks and cards used by the demo, and `src/lib/server/seed.ts` inserts or resets that data. `src/lib/answer-checking.ts` contains normalization and exact answer comparison. `src/lib/srs.ts` contains the level and interval rules.

The database functions are in `src/lib/server/queries.ts`. `getDecks` builds the dashboard summaries, `getDueCard` selects the next due card, and `submitReview` performs the central review operation. That operation checks the answer, calculates the new level and date, updates `progress`, and inserts a `reviews` row in one SQLite transaction. Keeping those writes together prevents the current state and the history from disagreeing.

The Svelte routes provide the dashboard, deck details, review screen, statistics page, and demo reset. The reset route exists so the same starting state can be shown during a recording.

## Running locally

```sh
npm install
npm run db:reset
npm run dev
```

Then open the local URL printed by Vite.

## Checks

```sh
npm test
npm run check
npm run build
```

The tests cover answer normalization, accepted answers, and the level boundaries of the review algorithm.
