import { after } from "@vendetta/patcher";
import { findByProps } from "@vendetta/metro";
import { PresenceStore } from "./lib/modules";
import { isInvisible, getRawActivity } from "./lib/utils";
// import ActivityModal from "./ui/ActivityModal"; // React Component
// For commands, we usually need the commands API.
const { registerCommand } = findByProps("registerCommand");

let unpatchStatus: (() => void) | undefined;
let unregisterCmd: (() => void) | undefined;

export default {
    onLoad: () => {
        console.log("GhostBuster: Loading...");

        // Patch PresenceStore.getStatus to reveal invisible users
        unpatchStatus = after("getStatus", PresenceStore, (args: any[], res: any) => {
            const userId = args[0];
            if (res === "offline") {
                if (isInvisible(userId)) {
                    // Return 'dnd' (Do Not Disturb) to signal they are actually here but hiding
                    // We could also try 'streaming' or something distinct if UI supports it
                    return "dnd";
                }
            }
            return res;
        });

        // Register /activity command
        // Note: Generic command registration might differ by client version, 
        // but this is the standard Vendetta API pattern.
        try {
            unregisterCmd = registerCommand({
                name: "activity",
                displayName: "activity",
                description: "Check raw activity data for a user",
                displayDescription: "Check raw activity data for a user",
                options: [
                    {
                        name: "user",
                        displayName: "user",
                        description: "The user to check",
                        displayDescription: "The user to check",
                        type: 6, // User type
                        required: true,
                    }
                ],
                execute: (args: any[], ctx: any) => {
                    const userId = args[0]?.value;
                    if (!userId) {
                        // Fallback or error
                        return { content: "Please select a user." };
                    }

                    const data = getRawActivity(userId);

                    return {
                        content: `**Activity Data for <@${userId}>:**\n\`\`\`json\n${data}\n\`\`\``
                    };
                }
            });
        } catch (e) {
            console.error("GhostBuster: Failed to register command", e);
        }

        console.log("GhostBuster: Loaded!");
    },
    onUnload: () => {
        console.log("GhostBuster: Unloading...");
        if (unpatchStatus) unpatchStatus();
        if (unregisterCmd) unregisterCmd();
    },
};
