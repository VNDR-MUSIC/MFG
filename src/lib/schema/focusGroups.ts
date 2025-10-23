
import type { Timestamp, DocumentReference } from 'firebase/firestore';

export interface FocusGroup {
    id: string;
    name: string;
    description: string;
    createdBy: DocumentReference; // Ref to a user in the 'users' collection
    createdAt: Timestamp;
    tracks: DocumentReference[]; // Array of refs to 'tracks' collection
    participants: DocumentReference[]; // Array of refs to 'users' collection
    isPublic: boolean;
}
