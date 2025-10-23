
import type { Timestamp, DocumentReference } from 'firebase/firestore';

export interface Analytics {
    id: string;
    focusGroupId: DocumentReference;
    trackId: DocumentReference;
    engagementRate: number;
    averageRating: number;
    sentimentScore: number;
    summary: string;
    updatedAt: Timestamp;
}
