import { randomBackground } from "$lib/scripts/data/backgrounds";
import { randomMarqueeText } from "$lib/scripts/data/marqueeTexts";
import type { TranslationMap } from "$lib/scripts/translations/translations";
import { DEFAULT_LANGUAGE } from "$lib/scripts/utils/constants";
import type { TranslationManifest } from "../../vite/plugins/translations-plugin";
import type { LayoutServerLoad } from "./$types";

export const prerender = "auto";

export const load: LayoutServerLoad = async({ cookies }) => {
    const language = cookies.get("suroi_language") ?? DEFAULT_LANGUAGE;
    const { manifest, importTranslation } = await import("virtual:translations-manifest") as {
        manifest: Record<string, TranslationManifest>
        importTranslation: (t: string) => Promise<TranslationMap>
    };
    const defaultTranslations = await importTranslation(DEFAULT_LANGUAGE);
    const translations = language === DEFAULT_LANGUAGE ? defaultTranslations : await importTranslation(language);
    return {
        language,
        translations,
        defaultTranslations,
        translationsManifest: manifest,
        background: randomBackground(),
        marqueeText: randomMarqueeText()
    };
};
