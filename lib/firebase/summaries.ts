import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./client";
import { COLLECTIONS } from "@/lib/schema/firestore";
import { DailySummaryRow } from "@/lib/schema/types";

export const saveDailySummary = async (userId: string, day: string, rows: DailySummaryRow[]) => {
  await addDoc(collection(db, COLLECTIONS.dailySummaries), {
    userId,
    day,
    rows,
    createdAt: serverTimestamp()
  });
};
