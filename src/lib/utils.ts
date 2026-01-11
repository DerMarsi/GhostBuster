import { PresenceStore } from "./modules";

export function isInvisible(userId: string): boolean {
    const status = PresenceStore.getStatus(userId);
    const activities = PresenceStore.getActivities(userId);

    if (status === "offline" && activities && activities.length > 0) {
        // Filter out "Custom Status" which might persist or be cached? 
        // Usually custom status (type 4) is enough to show they are "online" if it's updated, 
        // but "Listening to Spotify" (type 2) while offline is a dead giveaway.

        const realActivities = activities.filter((a: any) => a.type !== 4);
        return realActivities.length > 0;
    }
    return false;
}

export function getRawActivity(userId: string): string {
    const presence = {
        status: PresenceStore.getStatus(userId),
        activities: PresenceStore.getActivities(userId),
        clientStatus: PresenceStore.getClientStatus(userId)
    };
    return JSON.stringify(presence, null, 2);
}
