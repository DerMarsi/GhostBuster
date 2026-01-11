import { findByProps, findByStoreName } from "@vendetta/metro";

export const UserStore = findByStoreName("UserStore");
export const PresenceStore = findByStoreName("PresenceStore");
export const UserProfileStore = findByStoreName("UserProfileStore");
export const RelationshipStore = findByStoreName("RelationshipStore");

export const { showToast } = findByProps("showToast");
export const { Toasts } = findByProps("Toasts");

// Common modules usually needed
export const Clipboard = findByProps("setString", "getString");
