import { fail, redirect } from '@sveltejs/kit';
import { getDeck, getDueCard, getNextDueAt, submitReview } from '$lib/server/queries';

export function load({ params }) {
  const deckId = Number(params.deckId);
  const deck = getDeck(deckId);
  const card = getDueCard(deckId);

  return {
    deck,
    card,
    nextDueAt: card ? undefined : getNextDueAt(deckId)
  };
}

export const actions = {
  submit: async ({ request }) => {
    const form = await request.formData();
    const cardId = Number(form.get('cardId'));
    const answer = String(form.get('answer') ?? '');

    if (!cardId || !answer.trim()) {
      return fail(400, { missing: true });
    }

    return submitReview(cardId, answer);
  },
  reset: async () => {
    throw redirect(303, '/reset');
  }
};
