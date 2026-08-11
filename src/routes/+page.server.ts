import { getDecks } from '$lib/server/queries';

export function load() {
  return {
    decks: getDecks()
  };
}
