<script lang="ts">
  import { page } from "$app/state";
  import NavItem from "$lib/components/NavItem.svelte";
  import { gameUi } from "$lib/legacy/GameUi.svelte.ts";
  import { getTranslationContext, type TranslationData } from "$lib/scripts/translations/translations";
  import { fade } from "svelte/transition";

  const translate = getTranslationContext(page.data as TranslationData);
</script>

<nav class="ui-container absolute left-4 top-1/2 -translate-y-1/2 z-2 p-3 w-fit flex flex-col gap-2" transition:fade>
  <NavItem href="/"           title={translate("play")}          icon="lucide:biohazard"                />
  <NavItem href="/create"     title={translate("create")}        icon="lucide:pencil-sparkles" disabled />
  <NavItem href="#"           title={translate("loadout")}       icon="lucide:shirt"        	 onclick={() => gameUi.activeModal = "loadout"}  />
  <NavItem href="#"           title={translate("settings")}      icon="lucide:settings"        onclick={() => gameUi.activeModal = "settings"} />
  <NavItem href="/stats"      title={translate("stats")}         icon="lucide:chart-column"    disabled />
  <NavItem href="/news"       title={translate("news")}          icon="lucide:newspaper" />
  <NavItem href="/wiki"       title={translate("wiki")}          icon="lucide:book-open-text"  target="_blank" />
  <NavItem href="/status"     title={translate("server_status")} icon="lucide:server"          disabled />
  <NavItem href="/moderation" title={translate("moderation")}    icon="lucide:shield"     	  disabled />
</nav>
