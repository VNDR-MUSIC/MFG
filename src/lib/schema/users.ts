
import type { Timestamp, DocumentReference } from 'firebase/firestore';

export type UserRole = "user" | "admin" | "artist" | "listener" | "neutral";

export interface UserProfile {
    uid: string;
    displayName: string;
    email: string;
    role: UserRole;
    avatarUrl?: string; // Optional
    joinedAt: Timestamp;
    focusGroupsJoined?: DocumentReference[]; // Optional, array of refs to 'focus_groups' collection
    bio?: string;
    profilePictureUrl?: string;
    spotifyLink?: string;
    appleMusicLink?: string;
    twitterLink?: string;
    instagramLink?: string;
}
