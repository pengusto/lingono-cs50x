import { error } from '@sveltejs/kit';
import { getDeck } from '$lib/server/queries';

export function load({ params }) {
  const deck = getDeck(Number(params.id));
  if (!deck) error(404, 'Deck not found');

  return { deck };
}
