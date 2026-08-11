import { isCorrectAnswer } from '$lib/answer-checking';
import { intervalLabel, nextLevel, nextReviewAt } from '$lib/srs';
import { db } from './db';
import { seedDatabase } from './seed';

seedDatabase();

export type DeckSummary = {
  id: number;
  title: string;
  description: string;
  accentColor: string;
  totalCards: number;
  dueCards: number;
  averageLevel: number;
};

export type ReviewCard = {
  id: number;
  deckId: number;
  category: string;
  prompt: string;
  answer: string;
  hint: string | null;
  example: string | null;
  level: number;
  acceptedAnswers: string[];
};

export function getDecks(): DeckSummary[] {
  return db
    .prepare(
      `
      SELECT
        decks.id,
        decks.title,
        decks.description,
        decks.accent_color as accentColor,
        COUNT(cards.id) as totalCards,
        SUM(CASE WHEN progress.next_review_at <= strftime('%Y-%m-%dT%H:%M:%fZ', 'now') THEN 1 ELSE 0 END) as dueCards,
        AVG(progress.level) as averageLevel
      FROM decks
      JOIN cards ON cards.deck_id = decks.id
      JOIN progress ON progress.card_id = cards.id
      GROUP BY decks.id
      ORDER BY decks.id
    `
    )
    .all() as DeckSummary[];
}

export function getDeck(id: number): DeckSummary | undefined {
  return getDecks().find((deck) => deck.id === id);
}

export function getDueCard(deckId: number): ReviewCard | undefined {
  const card = db
    .prepare(
      `
      SELECT
        cards.id,
        cards.deck_id as deckId,
        cards.category,
        cards.prompt,
        cards.answer,
        cards.hint,
        cards.example,
        progress.level
      FROM cards
      JOIN progress ON progress.card_id = cards.id
      WHERE cards.deck_id = ? AND progress.next_review_at <= strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
      ORDER BY progress.next_review_at ASC, cards.id ASC
      LIMIT 1
    `
    )
    .get(deckId) as Omit<ReviewCard, 'acceptedAnswers'> | undefined;

  if (!card) return undefined;

  const acceptedRows = db
    .prepare('SELECT answer FROM card_answers WHERE card_id = ? ORDER BY id')
    .all(card.id) as { answer: string }[];

  return {
    ...card,
    acceptedAnswers: [card.answer, ...acceptedRows.map((row) => row.answer)]
  };
}

export function getNextDueAt(deckId: number): string | undefined {
  const row = db
    .prepare(
      `
      SELECT MIN(progress.next_review_at) as nextDueAt
      FROM cards
      JOIN progress ON progress.card_id = cards.id
      WHERE cards.deck_id = ?
    `
    )
    .get(deckId) as { nextDueAt: string | null };

  return row.nextDueAt ?? undefined;
}

export function submitReview(cardId: number, submittedAnswer: string) {
  const card = db
    .prepare(
      `
      SELECT cards.answer, progress.level
      FROM cards
      JOIN progress ON progress.card_id = cards.id
      WHERE cards.id = ?
    `
    )
    .get(cardId) as { answer: string; level: number };

  const acceptedRows = db
    .prepare('SELECT answer FROM card_answers WHERE card_id = ? ORDER BY id')
    .all(cardId) as { answer: string }[];

  const acceptedAnswers = [card.answer, ...acceptedRows.map((row) => row.answer)];
  const wasCorrect = isCorrectAnswer(submittedAnswer, acceptedAnswers);
  const newLevel = nextLevel(card.level, wasCorrect);
  const reviewedAt = new Date();
  const dueAt = nextReviewAt(newLevel, reviewedAt);

  const tx = db.transaction(() => {
    db.prepare(
      `
      UPDATE progress
      SET level = ?,
          next_review_at = ?,
          correct_count = correct_count + ?,
          wrong_count = wrong_count + ?,
          last_reviewed_at = ?
      WHERE card_id = ?
    `
    ).run(newLevel, dueAt, wasCorrect ? 1 : 0, wasCorrect ? 0 : 1, reviewedAt.toISOString(), cardId);

    db.prepare(
      `
      INSERT INTO reviews (card_id, submitted_answer, was_correct, previous_level, new_level, reviewed_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `
    ).run(cardId, submittedAnswer, wasCorrect ? 1 : 0, card.level, newLevel, reviewedAt.toISOString());
  });

  tx();

  return {
    wasCorrect,
    correctAnswer: card.answer,
    previousLevel: card.level,
    newLevel,
    nextReviewAt: dueAt,
    interval: intervalLabel(newLevel)
  };
}

export function getStats() {
  const totals = db
    .prepare(
      `
      SELECT
        COUNT(*) as reviews,
        SUM(CASE WHEN was_correct = 1 THEN 1 ELSE 0 END) as correct,
        SUM(CASE WHEN was_correct = 0 THEN 1 ELSE 0 END) as wrong
      FROM reviews
    `
    )
    .get() as { reviews: number; correct: number | null; wrong: number | null };

  const levels = db
    .prepare(
      `
      SELECT level, COUNT(*) as count
      FROM progress
      GROUP BY level
      ORDER BY level
    `
    )
    .all() as { level: number; count: number }[];

  return {
    reviews: totals.reviews,
    correct: totals.correct ?? 0,
    wrong: totals.wrong ?? 0,
    levels
  };
}

export function resetDemo() {
  seedDatabase(true);
}
