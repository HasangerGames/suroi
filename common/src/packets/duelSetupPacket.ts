import { ArmorDefinition, Armors } from "../definitions/items/armors";
import { BackpackDefinition, Backpacks } from "../definitions/items/backpacks";
import { GunDefinition, Guns } from "../definitions/items/guns";
import { MeleeDefinition, Melees } from "../definitions/items/melees";
import { LootDefinition, Loots } from "../definitions/loots";
import { Packet, PacketType } from "./packet";

export interface DuelSetupData {
    readonly type: PacketType.DuelSetup

    readonly primaryGun?: GunDefinition
    readonly secondaryGun?: GunDefinition
    readonly melee: MeleeDefinition

    readonly helmet?: ArmorDefinition
    readonly vest?: ArmorDefinition
    readonly backpack: BackpackDefinition

    readonly items: readonly LootDefinition[]
}

export const DuelSetupPacket = new Packet<DuelSetupData>(PacketType.DuelSetup, {
    serialize(stream, data) {
        stream.writeBooleanGroup(
            data.primaryGun !== undefined,
            data.secondaryGun !== undefined,
            data.helmet !== undefined,
            data.vest !== undefined
        );

        if (data.primaryGun !== undefined) {
            Guns.writeToStream(stream, data.primaryGun);
        }
        if (data.secondaryGun !== undefined) {
            Guns.writeToStream(stream, data.secondaryGun);
        }
        Melees.writeToStream(stream, data.melee);

        if (data.helmet !== undefined) {
            Armors.writeToStream(stream, data.helmet);
        }
        if (data.vest !== undefined) {
            Armors.writeToStream(stream, data.vest);
        }
        Backpacks.writeToStream(stream, data.backpack);

        stream.writeArray(data.items, item => Loots.writeToStream(stream, item));
    },

    deserialize(stream, data) {
        const [
            hasPrimary,
            hasSecondary,
            hasHelmet,
            hasVest
        ] = stream.readBooleanGroup();

        if (hasPrimary) {
            data.primaryGun = Guns.readFromStream(stream);
        }
        if (hasSecondary) {
            data.secondaryGun = Guns.readFromStream(stream);
        }
        data.melee = Melees.readFromStream(stream);

        if (hasHelmet) {
            data.helmet = Armors.readFromStream(stream);
        }
        if (hasVest) {
            data.vest = Armors.readFromStream(stream);
        }
        data.backpack = Backpacks.readFromStream(stream);

        data.items = stream.readArray(() => Loots.readFromStream(stream));
    }
});
