<script lang="ts">
  import { asset } from "$app/paths";
  import { page } from "$app/state";
  import { Ammos } from "$common/definitions/items/ammos";
  import { Armors, ArmorType } from "$common/definitions/items/armors";
  import { Backpacks } from "$common/definitions/items/backpacks";
  import { type GunDefinition, Guns } from "$common/definitions/items/guns";
  import { HealingItems } from "$common/definitions/items/healingItems";
  import { Melees } from "$common/definitions/items/melees";
  import { Scopes } from "$common/definitions/items/scopes";
  import { Throwables } from "$common/definitions/items/throwables";
  import { Loots } from "$common/definitions/loots";
  import { DuelSetupPacket } from "$common/packets/duelSetupPacket";
  import { DefinitionType, type ItemDefinition } from "$common/utils/objectDefinitions";
  import { getTranslationContext, type TranslationData } from "$lib/scripts/translations/translations";
  import type { TranslationKeys } from "$lib/scripts/translations/typings";
  import { LegacyBridge } from "$lib/scripts/utils/legacyBridge";
  import { gameUi } from "../../legacy/GameUi.svelte.ts";
  import Icon from "../Icon.svelte";

  const translate = getTranslationContext(page.data as TranslationData);

  interface SetupScreen {
    readonly title: string;
    readonly icon: string;
    readonly defs: readonly ItemDefinition[];
    readonly noneOption?: boolean;
    readonly hideSearchBox?: boolean;
    readonly searchBoxContents?: string;
    selectedItem?: string;
    selectedItems?: string[];
  }

  const setupScreens = $state<Record<string, SetupScreen>>({
    primaryGun: {
      title: "Primary",
      icon: "suroi:primary_gun",
      defs: Guns.definitions,
      noneOption: true
    },
    secondaryGun: {
      title: "Secondary",
      icon: "suroi:secondary_gun",
      defs: Guns.definitions,
      noneOption: true
    },
    melee: {
      title: "Melee",
      icon: "suroi:melee",
      defs: Melees.definitions,
      selectedItem: "fists"
    },
    helmet: {
      title: "Helmet",
      icon: "suroi:helmet",
      defs: Armors.definitions.filter(({ armorType }) => armorType === ArmorType.Helmet),
      hideSearchBox: true,
      noneOption: true
    },
    vest: {
      title: "Vest",
      icon: "suroi:vest",
      defs: Armors.definitions.filter(({ armorType }) => armorType === ArmorType.Vest),
      hideSearchBox: true,
      noneOption: true
    },
    backpack: {
      title: "Backpack",
      icon: "lucide:backpack",
      defs: Backpacks.definitions,
      selectedItem: "bag",
      hideSearchBox: true
    },
    items: {
      title: "Items",
      icon: "suroi:frag_grenade",
      defs: [
        ...HealingItems.definitions,
        ...Scopes.definitions.filter(({ giveByDefault }) => !giveByDefault),
        ...Throwables.definitions.filter(({ devItem }) => !devItem)
      ],
      selectedItems: []
    }
  });
  let currentScreenId = $state<string>("primaryGun");
  let currentScreen = $derived(setupScreens[currentScreenId]);
  let currentDefs = $derived((() => {
    if (currentScreen.hideSearchBox) {
      return currentScreen.defs;
    } else {
      return currentScreen.defs.filter(def => def.name.toLowerCase().includes(currentScreen.searchBoxContents?.toLowerCase() ?? ""));
    }
  })());

  const textureFolders: Partial<Record<DefinitionType, string>> = {
    [DefinitionType.Gun]: "weapons",
    [DefinitionType.Melee]: "weapons",
    [DefinitionType.Armor]: "loot",
    [DefinitionType.Backpack]: "loot",
    [DefinitionType.HealingItem]: "loot",
    [DefinitionType.Scope]: "loot",
    [DefinitionType.Throwable]: "weapons"
  };

  function weaponStyle(def: GunDefinition) {
    const color = Ammos.fromString(def.ammoType).characteristicColor;
    return `
        outline-color: hsl(${color.hue}, ${color.saturation}%, ${(color.lightness + 50) / 3}%);
        background-color: hsla(${color.hue}, ${color.saturation}%, ${color.lightness / 2}%, 50%);
        color: hsla(${color.hue}, ${color.saturation}%, 90%)`;
  }

  function generatePreset(): string {
    return Object.values(setupScreens).map(screen => screen.selectedItem).join(";");
  }

  function submit() {
    gameUi.activeModal = undefined;
    LegacyBridge.sendPacket(DuelSetupPacket.create({
      primaryGun: Guns.fromStringSafer(setupScreens.primaryGun.selectedItem),
      secondaryGun: Guns.fromStringSafer(setupScreens.secondaryGun.selectedItem),
      melee: Melees.fromStringSafer(setupScreens.melee.selectedItem),

      helmet: Armors.fromStringSafer(setupScreens.helmet.selectedItem),
      vest: Armors.fromStringSafer(setupScreens.vest.selectedItem),
      backpack: Backpacks.fromStringSafer(setupScreens.backpack.selectedItem),

      items: setupScreens.items.selectedItems?.map(item => Loots.fromStringSafe(item))
    }));
  }
</script>

<div class="ui-container max-w-225 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-clip p-4 flex flex-col gap-2">
  <div class="flex gap-2 justify-center">
    {#each Object.entries(setupScreens) as [screenId, screen]}
      <label class="button {currentScreenId === screenId ? "bg-amber-600" : "bg-gray-600"} h-fit">
        <input type="radio" bind:group={currentScreenId} value={screenId} class="sr-only" />
        <Icon src={screen.icon} size={8} />
      </label>
    {/each}
  </div>

  <div class="flex flex-col gap-2">
    <h1 class="font-bold text-2xl text-shadow-lg">{currentScreen.title}</h1>
    {#if !currentScreen.hideSearchBox}
      <input type="text" class="bg-white text-black p-1 mx-3 rounded-md" placeholder="Search..." bind:value={currentScreen.searchBoxContents} />
    {/if}
    <div class="flex flex-wrap gap-2 max-h-50 overflow-scroll h-fit rounded-md p-3 *:[&:has(>input:checked)]:ring-3">
      {#if currentScreen.noneOption}
        <label class="rounded-md flex gap-2 p-2 cursor-pointer select-none">
          <span class="font-bold text-md ml-auto self-end">None</span>
          <input type="radio" bind:group={currentScreen.selectedItem} value={undefined} class="sr-only" />
        </label>
      {/if}
      {#each currentDefs as def}
        <label class="rounded-md flex gap-2 p-2 cursor-pointer select-none" style={def.defType === DefinitionType.Gun ? weaponStyle(def as GunDefinition) : undefined}>
          <img src={asset(`/img/game/${textureFolders[def.defType]}/${def.idString}.svg`)} alt={translate(def.idString as TranslationKeys)} draggable="false" class="h-12" />
          <span class="font-bold text-md ml-auto self-end">{translate(def.idString as TranslationKeys)}</span>
          {#if currentScreen.selectedItems !== undefined}
            <input type="checkbox" bind:group={currentScreen.selectedItems} value={def.idString} class="sr-only" />
          {:else}
            <input type="radio" bind:group={currentScreen.selectedItem} value={def.idString} class="sr-only" />
          {/if}
        </label>
      {/each}
    </div>
  </div>
  <div class="flex gap-2 items-center">
    <span class="mr-2 font-bold">Preset</span>
    <input type="text" class="bg-white text-black p-1 rounded-md font-mono grow" value={generatePreset()} />
    <button class="button bg-gray-600"><Icon src="lucide:clipboard-paste" /> Load From Clipboard</button>
    <button class="button bg-gray-600"><Icon src="lucide:clipboard-copy" /> Copy</button>
  </div>
  <button class="button bg-primary text-3xl w-full flex justify-center" onclick={submit}><Icon src="lucide:swords" size={8} /> Battle</button>
</div>

<style>
  label.rounded-md {
    opacity: 1;
    background: hsl(0, 0%, 77%);
    background: linear-gradient(
        90deg,
        hsla(0, 0%, 77%, 0.45) 0%,
        hsla(0, 0%, 77%, 0.45) 25%,
        hsla(0, 0%, 9%, 0.5) 100%
    );
  }
</style>
