import { Badges } from "$common/definitions/badges";
import { Emotes } from "$common/definitions/emotes";
import { Loots } from "$common/definitions/loots";
import type { TranslationManifest } from "../../../../vite/plugins/translations-plugin";
import type { TranslationKeys } from "./typings";

export type TranslationData = { language: string, translations: TranslationMap, defaultTranslations: TranslationMap };
export type TranslationMap = Partial<Record<TranslationKeys, string>> & TranslationManifest;
export type TranslationFunction = (key: TranslationKeys | undefined, inputs?: Record<string, string>) => string;

export const getTranslationContext = (data: TranslationData): TranslationFunction => (key, inputs) => {
    if (key === undefined) return "";

    // easter egg language
    if (data.language === "hp18") return "HP-18";

    let foundTranslation: string | undefined;
    foundTranslation = data.translations[key] ?? data.defaultTranslations[key];
    if (foundTranslation !== undefined && inputs !== undefined) {
        for (const [input, replacement] of Object.entries(inputs)) {
            foundTranslation = foundTranslation.replace(`$${input}$`, replacement);
        }
    }

    foundTranslation ??= key.startsWith("emote_") ? Emotes.fromStringSafe(key.slice("emote_".length))?.name : undefined;
    foundTranslation ??= key.startsWith("bdg_") ? Badges.fromStringSafe(key)?.name : undefined;
    foundTranslation ??= Loots.fromStringSafe(key)?.name;

    foundTranslation ??= key;

    return foundTranslation;
};
