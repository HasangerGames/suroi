<script lang="ts">
  import { Numeric } from "$common/utils/math";
  import { newsPosts as posts } from "virtual:news-posts";
  import { humanDate } from "../../lib/scripts/utils/misc";
  import Pagination from "./Pagination.svelte";
  import { asset } from "$app/paths";
  import Nav from "$lib/components/Nav.svelte";

  let page = $state(0);
  let perPage = 5;
  const pages = $derived(Math.ceil(posts.length / perPage));
  const currentPage = $derived(posts?.slice(Numeric.min(page * perPage, posts.length), Numeric.min((page + 1) * perPage, posts.length)));
</script>

<Nav />

<div class="mx-auto max-w-150 flex flex-col items-center gap-8">
  <Pagination bind:page={page} {pages} />
  {#each currentPage as post}
    <article class="bg-suroi-black-transparent rounded-3xl backdrop-blur-3xl p-3 flex flex-col gap-4">
      <h3 class="text-3xl font-bold">{post.title}</h3>
      <i class="text-sm">
        {humanDate(post.date)}
        <br>
        Written by: {post.author}
      </i>
      {#if post.bannerImage}
        <span class="news-banner"><img src={asset(`/img/news/${post.bannerImage}`)} alt="{post.title}"></span><br>
      {/if}
      <div class="leading-6">{@html post.description}</div>
      {#if post.body}
        <div class="long-desc">{@html post.body}</div>
      {/if}
    </article>
  {/each}
  <Pagination bind:page={page} {pages} />
</div>

<style>
  :global(li) {
      list-style-type: disc;
      padding-inline-start: 15px;
      list-style-position: inside;
  }

  :global(li li) {
      list-style-type: circle;
      padding-inline-start: 20px;
  }

  :global(h1) {
      font-weight: bold;
      font-size: 25px;
  }

  :global(h2) {
      font-weight: bold;
      font-size: 20px;
  }
</style>
