<script lang="ts">
  let { data } = $props();
  let stats = $derived(data.stats);
  let accuracy = $derived(stats.reviews ? Math.round((stats.correct / stats.reviews) * 100) : 0);
</script>

<svelte:head>
  <title>Stats | Lingono</title>
</svelte:head>

<main class="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-6">
  <a class="text-sm font-semibold text-ink/70" href="/">Back</a>

  <section class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
    <h1 class="text-3xl font-bold">Stats</h1>
    <dl class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div class="rounded-md bg-paper p-3 text-center">
        <dt class="text-xs text-ink/60">Reviews</dt>
        <dd class="text-2xl font-bold">{stats.reviews}</dd>
      </div>
      <div class="rounded-md bg-paper p-3 text-center">
        <dt class="text-xs text-ink/60">Correct</dt>
        <dd class="text-2xl font-bold">{stats.correct}</dd>
      </div>
      <div class="rounded-md bg-paper p-3 text-center">
        <dt class="text-xs text-ink/60">Wrong</dt>
        <dd class="text-2xl font-bold">{stats.wrong}</dd>
      </div>
      <div class="rounded-md bg-paper p-3 text-center">
        <dt class="text-xs text-ink/60">Accuracy</dt>
        <dd class="text-2xl font-bold">{accuracy}%</dd>
      </div>
    </dl>
  </section>

  <section class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
    <h2 class="text-xl font-bold">Cards by level</h2>
    <div class="mt-4 space-y-2">
      {#each stats.levels as row}
        <div class="flex items-center gap-3">
          <span class="w-16 text-sm font-semibold">Level {row.level}</span>
          <div class="h-3 flex-1 rounded-full bg-paper">
            <div class="h-3 rounded-full bg-matcha" style={`width: ${row.count * 8}%`}></div>
          </div>
          <span class="w-8 text-right text-sm font-semibold">{row.count}</span>
        </div>
      {/each}
    </div>
  </section>

  <form method="POST" action="/reset">
    <button class="w-full rounded-md border border-ink/15 px-4 py-3 font-bold" type="submit">
      Reset demo progress
    </button>
  </form>
</main>
