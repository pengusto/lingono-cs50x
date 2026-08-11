<script lang="ts">
  let { data } = $props();
</script>

<svelte:head>
  <title>Lingono</title>
</svelte:head>

<main class="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-4 py-6 sm:px-6">
  <header class="flex items-center justify-between gap-4">
    <div>
      <p class="text-sm font-semibold uppercase tracking-wide text-matcha">Lingono</p>
      <h1 class="text-3xl font-bold text-ink">Today&apos;s Japanese reviews</h1>
    </div>
    <a class="rounded-md border border-ink/15 px-3 py-2 text-sm font-semibold" href="/stats">Stats</a>
  </header>

  <section class="grid gap-4 md:grid-cols-3">
    {#each data.decks as deck}
      <article class="rounded-lg bg-white p-5 shadow-sm ring-1 ring-ink/10">
        <div class="mb-4 h-2 rounded-full" style={`background: ${deck.accentColor}`}></div>
        <h2 class="text-xl font-bold">{deck.title}</h2>
        <p class="mt-2 min-h-12 text-sm text-ink/70">{deck.description}</p>
        <dl class="mt-5 grid grid-cols-3 gap-2 text-center">
          <div class="rounded-md bg-paper p-2">
            <dt class="text-xs text-ink/60">Due</dt>
            <dd class="text-lg font-bold">{deck.dueCards}</dd>
          </div>
          <div class="rounded-md bg-paper p-2">
            <dt class="text-xs text-ink/60">Cards</dt>
            <dd class="text-lg font-bold">{deck.totalCards}</dd>
          </div>
          <div class="rounded-md bg-paper p-2">
            <dt class="text-xs text-ink/60">Avg</dt>
            <dd class="text-lg font-bold">{Number(deck.averageLevel).toFixed(1)}</dd>
          </div>
        </dl>
        <div class="mt-5 flex gap-2">
          <a
            class="flex-1 rounded-md bg-ink px-4 py-3 text-center text-sm font-bold text-white"
            href={`/review/${deck.id}`}
          >
            Review
          </a>
          <a
            class="rounded-md border border-ink/15 px-4 py-3 text-center text-sm font-bold"
            href={`/decks/${deck.id}`}
          >
            Open
          </a>
        </div>
      </article>
    {/each}
  </section>
</main>
