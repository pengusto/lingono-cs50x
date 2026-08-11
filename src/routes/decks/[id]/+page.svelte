<script lang="ts">
  let { data } = $props();
  let deck = $derived(data.deck);
</script>

<svelte:head>
  <title>{deck.title} | Lingono</title>
</svelte:head>

<main class="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-6">
  <a class="text-sm font-semibold text-ink/70" href="/">Back</a>

  <section class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
    <div class="mb-5 h-2 rounded-full" style={`background: ${deck.accentColor}`}></div>
    <h1 class="text-3xl font-bold">{deck.title}</h1>
    <p class="mt-3 text-ink/70">{deck.description}</p>

    <dl class="mt-6 grid grid-cols-3 gap-3 text-center">
      <div class="rounded-md bg-paper p-3">
        <dt class="text-xs text-ink/60">Due now</dt>
        <dd class="text-2xl font-bold">{deck.dueCards}</dd>
      </div>
      <div class="rounded-md bg-paper p-3">
        <dt class="text-xs text-ink/60">Cards</dt>
        <dd class="text-2xl font-bold">{deck.totalCards}</dd>
      </div>
      <div class="rounded-md bg-paper p-3">
        <dt class="text-xs text-ink/60">Average level</dt>
        <dd class="text-2xl font-bold">{Number(deck.averageLevel).toFixed(1)}</dd>
      </div>
    </dl>

    <a
      class="mt-6 block rounded-md bg-ink px-4 py-3 text-center font-bold text-white"
      href={`/review/${deck.id}`}
    >
      Start review
    </a>
  </section>
</main>
