
import type { Timestamp, DocumentReference } from 'firebase/firestore';

export interface Track {
    id: string;
    artistId: DocumentReference; // Ref to a user in the 'users' collection
    title: string;
    genre: string;
    fileUrl: string;
    duration: number; // in seconds
    uploadedAt: Timestamp;
    tags: string[];
    focusGroupIds: DocumentReference[]; // Array of refs to 'focus_groups' collection
}
