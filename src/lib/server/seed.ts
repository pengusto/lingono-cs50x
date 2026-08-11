import { db, migrate } from './db';
import { seedDecks } from './seed-data';

export function seedDatabase(reset = false) {
  migrate();

  if (reset) {
    db.exec(`
      DELETE FROM reviews;
      DELETE FROM progress;
      DELETE FROM card_answers;
      DELETE FROM cards;
      DELETE FROM decks;
      DELETE FROM sqlite_sequence WHERE name IN ('reviews', 'card_answers', 'cards', 'decks');
    `);
  }

  const count = db.prepare('SELECT COUNT(*) as count FROM decks').get() as { count: number };
  if (count.count > 0) return;

  const insertDeck = db.prepare(
    'INSERT INTO decks (title, description, accent_color) VALUES (?, ?, ?)'
  );
  const insertCard = db.prepare(
    `INSERT INTO cards (deck_id, category, prompt, answer, hint, example)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  const insertAccepted = db.prepare('INSERT INTO card_answers (card_id, answer) VALUES (?, ?)');
  const insertProgress = db.prepare(
    `INSERT INTO progress (card_id, level, next_review_at, correct_count, wrong_count)
     VALUES (?, 1, ?, 0, 0)`
  );

  const now = new Date(0).toISOString();

  const tx = db.transaction(() => {
    for (const deck of seedDecks) {
      const deckResult = insertDeck.run(deck.title, deck.description, deck.accentColor);
      const deckId = Number(deckResult.lastInsertRowid);

      for (const card of deck.cards) {
        const cardResult = insertCard.run(
          deckId,
          card.category,
          card.prompt,
          card.answer,
          card.hint,
          card.example
        );
        const cardId = Number(cardResult.lastInsertRowid);
        insertProgress.run(cardId, now);

        for (const answer of card.accepted) {
          insertAccepted.run(cardId, answer);
        }
      }
    }
  });

  tx();
}
