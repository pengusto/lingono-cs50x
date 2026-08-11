<script lang="ts">
  let { data, form } = $props();
  let showHint = $state(false);
  const card = $derived(data.card);
</script>

<svelte:head>
  <title>Review | Lingono</title>
</svelte:head>

<main class="mx-auto flex min-h-screen max-w-2xl flex-col gap-5 px-4 py-6">
  <nav class="flex items-center justify-between">
    <a class="text-sm font-semibold text-ink/70" href="/">Back</a>
    {#if data.deck}
      <a class="text-sm font-semibold text-ink/70" href={`/decks/${data.deck.id}`}>{data.deck.title}</a>
    {/if}
  </nav>

  {#if !data.deck}
    <section class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
      <h1 class="text-2xl font-bold">Deck not found</h1>
      <a class="mt-4 inline-block rounded-md bg-ink px-4 py-3 font-bold text-white" href="/">Dashboard</a>
    </section>
  {:else if !card}
    <section class="rounded-lg bg-white p-6 text-center shadow-sm ring-1 ring-ink/10">
      <p class="text-sm font-semibold uppercase tracking-wide text-matcha">Done</p>
      <h1 class="mt-2 text-2xl font-bold">No cards due right now</h1>
      {#if data.nextDueAt}
        <p class="mt-3 text-ink/70">Next card: {new Date(data.nextDueAt).toLocaleString()}</p>
      {/if}
      <div class="mt-6 flex justify-center gap-3">
        <a class="rounded-md bg-ink px-4 py-3 font-bold text-white" href="/">Dashboard</a>
        <a class="rounded-md border border-ink/15 px-4 py-3 font-bold" href="/stats">Stats</a>
      </div>
    </section>
  {:else}
    <section class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
      <div class="flex items-center justify-between gap-3">
        <span class="rounded-full bg-paper px-3 py-1 text-xs font-bold uppercase">{card.category}</span>
        <span class="text-sm font-semibold text-ink/60">Level {card.level}</span>
      </div>

      <h1 class="my-8 text-center text-6xl font-black tracking-normal sm:text-7xl">{card.prompt}</h1>

      {#if !form}
        <form method="POST" action="?/submit" class="space-y-4">
          <input type="hidden" name="cardId" value={card.id} />
          <label class="block">
            <span class="text-sm font-semibold">English answer</span>
            <input
              class="mt-2 w-full rounded-md border border-ink/20 bg-white px-4 py-3 text-lg outline-none focus:border-matcha focus:ring-2 focus:ring-matcha/20"
              name="answer"
              autocomplete="off"
              required
            />
          </label>
          <div class="flex gap-3">
            <button class="flex-1 rounded-md bg-ink px-4 py-3 font-bold text-white" type="submit">
              Submit
            </button>
            {#if card.hint}
              <button
                class="rounded-md border border-ink/15 px-4 py-3 font-bold"
                type="button"
                onclick={() => (showHint = !showHint)}
              >
                Hint
              </button>
            {/if}
          </div>
          {#if showHint && card.hint}
            <p class="rounded-md bg-paper p-3 text-sm text-ink/75">{card.hint}</p>
          {/if}
        </form>
      {:else}
        <div
          class={`rounded-lg p-4 ${form.wasCorrect ? 'bg-matcha/10 text-matcha' : 'bg-ume/10 text-ume'}`}
        >
          <p class="text-lg font-black">{form.wasCorrect ? 'Correct' : 'Not quite'}</p>
          <p class="mt-2 text-ink">Answer: <strong>{form.correctAnswer}</strong></p>
          <p class="mt-1 text-ink">
            Level {form.previousLevel} -> {form.newLevel}; next review in {form.interval}.
          </p>
          {#if card.example}
            <p class="mt-3 rounded-md bg-white/70 p-3 text-ink">{card.example}</p>
          {/if}
        </div>

        <a
          class="mt-4 block rounded-md bg-ink px-4 py-3 text-center font-bold text-white"
          href={`/review/${data.deck.id}`}
        >
          Next
        </a>
      {/if}
    </section>
  {/if}
</main>
