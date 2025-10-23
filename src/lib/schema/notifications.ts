
import type { Timestamp, DocumentReference } from 'firebase/firestore';

export type NotificationType = "alert" | "update" | "feedback" | "session";

export interface Notification {
    id: string;
    userId: DocumentReference;
    message: string;
    type: NotificationType;
    isRead: boolean;
    createdAt: Timestamp;
}
