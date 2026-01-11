'use strict';

var patcher = require('@vendetta/patcher');
var metro = require('@vendetta/metro');

metro.findByStoreName("UserStore");
const PresenceStore = metro.findByStoreName("PresenceStore");
metro.findByStoreName("UserProfileStore");
metro.findByStoreName("RelationshipStore");
const { showToast } = metro.findByProps("showToast");
const { Toasts } = metro.findByProps("Toasts");
// Common modules usually needed
metro.findByProps("setString", "getString");

function isInvisible(userId) {
    const status = PresenceStore.getStatus(userId);
    const activities = PresenceStore.getActivities(userId);
    if (status === "offline" && activities && activities.length > 0) {
        // Filter out "Custom Status" which might persist or be cached? 
        // Usually custom status (type 4) is enough to show they are "online" if it's updated, 
        // but "Listening to Spotify" (type 2) while offline is a dead giveaway.
        const realActivities = activities.filter((a)=>a.type !== 4);
        return realActivities.length > 0;
    }
    return false;
}
function getRawActivity(userId) {
    const presence = {
        status: PresenceStore.getStatus(userId),
        activities: PresenceStore.getActivities(userId),
        clientStatus: PresenceStore.getClientStatus(userId)
    };
    return JSON.stringify(presence, null, 2);
}

// import ActivityModal from "./ui/ActivityModal"; // React Component
// For commands, we usually need the commands API.
const { registerCommand } = metro.findByProps("registerCommand");
let unpatchStatus;
let unregisterCmd;
var index = {
    onLoad: ()=>{
        console.log("GhostBuster: Loading...");
        // Patch PresenceStore.getStatus to reveal invisible users
        unpatchStatus = patcher.after("getStatus", PresenceStore, (args, res)=>{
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
                        type: 6,
                        required: true
                    }
                ],
                execute: (args, ctx)=>{
                    const userId = args[0]?.value;
                    if (!userId) {
                        // Fallback or error
                        return {
                            content: "Please select a user."
                        };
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
    onUnload: ()=>{
        console.log("GhostBuster: Unloading...");
        if (unpatchStatus) unpatchStatus();
        if (unregisterCmd) unregisterCmd();
    }
};

module.exports = index;
