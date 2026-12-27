import z from "zod";
import { GameMode, Port, TeamMode } from "../misc";

export const GameInfo = z.object({
    id: z.string(),
    port: Port,
    gameMode: GameMode,
    teamMode: TeamMode,
    region: z.string().optional(),
    playerCount: z.number(),
    startedTime: z.number(),
    allowJoin: z.boolean(),
    // creatorId: z.string(),
    ping: z.number().optional()
});
export type GameInfo = z.infer<typeof GameInfo>;

export const GamesApiResponse = z.array(GameInfo);
export type GamesApiResponse = z.infer<typeof GamesApiResponse>;
