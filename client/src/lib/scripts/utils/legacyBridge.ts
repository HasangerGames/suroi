import type { GameConsole } from "../console/gameConsole";
import type { Game } from "../game";
import type { TranslationFunction } from "../translations/translations";

// this fuckass class only exists because a bunch of stuff imports jQuery and pixi which don't play nice with SSR
export const LegacyBridge = new (class LegacyBridge {
    getBuiltInCVar!: typeof GameConsole.getBuiltInCVar;
    setBuiltInCVar!: typeof GameConsole.setBuiltInCVar;
    sendPacket!: typeof Game.sendPacket;
    play!: typeof Game.play;
    endGame!: typeof Game.endGame;
    translate!: TranslationFunction;
})();
