import { getStats } from '$lib/server/queries';

export function load() {
  return {
    stats: getStats()
  };
}
