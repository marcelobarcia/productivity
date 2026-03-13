import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from "firebase/firestore";
import { db } from "./client";
import { COLLECTIONS } from "@/lib/schema/firestore";
import { Task } from "@/lib/schema/types";

export const subscribeTasks = (userId: string, onData: (tasks: Task[]) => void) => {
  const q = query(
    collection(db, COLLECTIONS.tasks),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snap) => {
    const tasks = snap.docs.map((docItem) => ({ id: docItem.id, ...docItem.data() })) as Task[];
    onData(tasks);
  });
};

export const createTask = async (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
  await addDoc(collection(db, COLLECTIONS.tasks), {
    ...task,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
};

export const updateTask = async (taskId: string, patch: Partial<Task>) => {
  await updateDoc(doc(db, COLLECTIONS.tasks, taskId), {
    ...patch,
    updatedAt: serverTimestamp()
  });
};
