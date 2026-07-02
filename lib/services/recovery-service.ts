import {
  addDoc,
  collection,
  doc,
  deleteDoc,
  serverTimestamp,
  setDoc
} from "firebase/firestore";

import { getDbInstance } from "@/lib/firebase/client";
import { firestoreCollections } from "@/lib/firestore-collections";
import type { ChatMessage, GeneratedPlanResponse, IntakePayload } from "@/types";

function safeUserDoc(userId: string) {
  const db = getDbInstance();
  if (!db) throw new Error("Firestore is not configured.");
  return doc(db, firestoreCollections.users, userId);
}

export async function saveIntake(userId: string, intake: IntakePayload) {
  await setDoc(
    safeUserDoc(userId),
    {
      lastIntake: intake,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}

export async function saveRecoveryPlan(userId: string, payload: GeneratedPlanResponse) {
  const db = getDbInstance();
  if (!db) throw new Error("Firestore is not configured.");
  return addDoc(collection(db, firestoreCollections.recoveryPlans), {
    userId,
    ...payload,
    createdAt: serverTimestamp()
  });
}

export async function saveMoodEntry(userId: string, mood: string, score: number) {
  const db = getDbInstance();
  if (!db) throw new Error("Firestore is not configured.");
  return addDoc(collection(db, firestoreCollections.moodTracking), {
    userId,
    mood,
    score,
    createdAt: serverTimestamp()
  });
}

export async function saveChatHistory(userId: string, messages: ChatMessage[]) {
  const db = getDbInstance();
  if (!db) throw new Error("Firestore is not configured.");
  return addDoc(collection(db, firestoreCollections.chatHistory), {
    userId,
    messages,
    createdAt: serverTimestamp()
  });
}

export async function deleteHistory(userId: string) {
  const db = getDbInstance();
  if (!db) throw new Error("Firestore is not configured.");
  await deleteDoc(doc(db, firestoreCollections.users, userId));
}
