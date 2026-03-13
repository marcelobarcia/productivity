import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./client";
import { COLLECTIONS } from "@/lib/schema/firestore";
import { FocusSession } from "@/lib/schema/types";

export const createFocusSession = async (session: Omit<FocusSession, "id">) => {
  await addDoc(collection(db, COLLECTIONS.focusSessions), {
    ...session,
    createdAt: serverTimestamp()
  });
};
