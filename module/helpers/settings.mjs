/**
 * This file defines user settings for the system module.
 */
import LOGGER from "../utils/logger.mjs";

import { CS_CONSTANTS } from "./constants.mjs";


const registerSystemSettings = () => {
    game.settings.register(CS_CONSTANTS.Settings.SYSTEM_NAME, CS_CONSTANTS.Settings.DEBUG_LOGS, {
        name: "GAME.SETTINGS.DebugLogs.name", 
        hint: "GAME.SETTINGS.DebugLogs.hint",
        scope: "world",
        config: true,
        type: Boolean,
        default: false,
        onChange: (value) => {
            LOGGER.info(`${CS_CONSTANTS.Settings.DEBUG_LOGS} changed to ${value}`);
        }
    });
    game.settings.register(CS_CONSTANTS.Settings.SYSTEM_NAME, CS_CONSTANTS.Settings.ARMOR_PENALTY_SIFRP, {
        name: "GAME.SETTINGS.ArmorPenaltySIFRP.name",
        hint: "GAME.SETTINGS.ArmorPenaltySIFRP.hint",
        scope: "world",
        config: true,
        type: Boolean,
        default: false,
        onChange: (value) => {
            LOGGER.info(`${CS_CONSTANTS.Settings.ARMOR_PENALTY_SIFRP} changed to ${value}`);
            
            //Refresh actor sheets
            const actorsToRefresh = new Set(game.actors);
            for (const token of canvas.tokens?.placeables ?? []) {
                if (token.actor) actorsToRefresh.add(token.actor);
            }

            for (const actor of actorsToRefresh) {
                actor.reset();
                if (actor.sheet?.rendered) {
                    actor.sheet.render();
                }
            }   
        }
    });
        game.settings.register(CS_CONSTANTS.Settings.SYSTEM_NAME, CS_CONSTANTS.Settings.NON_HUMAN_ANCESTRY, {
        name: "GAME.SETTINGS.Ancestry.name",
        hint: "GAME.SETTINGS.Ancestry.hint",
        scope: "world",
        config: true,
        type: Boolean,
        default: false,
        onChange: (value) => {
            LOGGER.info(`${CS_CONSTANTS.Settings.NON_HUMAN_ANCESTRY} changed to ${value}`);
            
            //Refresh actor sheets
            const actorsToRefresh = new Set(game.actors);
            for (const token of canvas.tokens?.placeables ?? []) {
                if (token.actor) actorsToRefresh.add(token.actor);
            }

            for (const actor of actorsToRefresh) {
                actor.reset();
                if (actor.sheet?.rendered) {
                    actor.sheet.render();
                }
            }   
        }
    });
    game.settings.register(CS_CONSTANTS.Settings.SYSTEM_NAME, CS_CONSTANTS.Settings.CURRENT_VERSION, {
        name: "GAME.SETTINGS.CurrentVersion.name",
        scope: "world",
        config: true,
        type:String,
        default: game.system.version
    });
    
};

export default registerSystemSettings;

