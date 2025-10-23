
import type { Timestamp, DocumentReference } from 'firebase/firestore';

export interface FeedbackSession {
    id: string;
    focusGroupId: DocumentReference;
    trackId: DocumentReference;
    userId: DocumentReference;
    feedbackText: string;
    rating: number; // 1-5
    reactions: Record<string, number>;
    createdAt: Timestamp;
}
