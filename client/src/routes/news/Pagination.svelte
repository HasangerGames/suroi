<script lang="ts">
  import Icon from "$lib/components/Icon.svelte";

  let { page = $bindable(), pages } = $props();

  function toPage(newPage: number): void {
    page = newPage;
    window.scrollTo(0, 0);
  }

  const backBtnsDisabled = $derived(page === 0);
  const forwardBtnsDisabled = $derived(page === pages - 1);
</script>

<div class="flex items-center gap-4 mx-auto">
  <button
    class="button bg-blue-500"
    disabled={backBtnsDisabled}
    aria-label="First page"
    onclick={() => toPage(0)}
  >
    <Icon src="lucide:chevrons-left" />
  </button>
  <button
    class="button bg-blue-500"
    disabled={backBtnsDisabled}
    aria-label="Previous page"
    onclick={() => toPage(page - 1)}
  >
    <Icon src="lucide:chevron-left" />
  </button>

  <span style="user-select: none">Page {page + 1} / {pages}</span>

  <button
    class="button bg-blue-500"
    disabled={forwardBtnsDisabled}
    aria-label="Next page"
    onclick={() => toPage(page + 1)}
  >
    <Icon src="lucide:chevron-right" />
  </button>
  <button
    class="button bg-blue-500"
    disabled={forwardBtnsDisabled}
    aria-label="Last page"
    onclick={() => toPage(pages - 1)}
  >
    <Icon src="lucide:chevrons-right" />
  </button>
</div>
