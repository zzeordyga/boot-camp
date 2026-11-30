import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type DocumentData,
  type QueryDocumentSnapshot,
  type Unsubscribe,
} from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import type { NewTaskInput, Task } from "@/types/task";

const COLLECTION = "tasks";

function toTask(snap: QueryDocumentSnapshot<DocumentData>): Task {
  // 'estimate' -> createdAt tidak null sementara server belum mengisi timestamp
  const data = snap.data({ serverTimestamps: "estimate" });
  return {
    id: snap.id,
    title: data.title ?? "",
    description: data.description ?? "",
    completed: Boolean(data.completed),
    createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
  };
}

/** READ (real-time): panggil unsubscribe hasilnya saat cleanup. */
export function subscribeToTasks(
  onData: (tasks: Task[]) => void,
  onError: (error: Error) => void
): Unsubscribe {
  const q = query(collection(getDb(), COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map(toTask)),
    (error) => onError(error)
  );
}

/** CREATE */
export async function createTask({ title, description }: NewTaskInput) {
  return addDoc(collection(getDb(), COLLECTION), {
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: serverTimestamp(),
  });
}

/** UPDATE */
export async function updateTask(
  id: string,
  changes: Partial<Pick<Task, "title" | "description" | "completed">>
) {
  return updateDoc(doc(getDb(), COLLECTION, id), changes);
}

/** DELETE */
export async function deleteTask(id: string) {
  return deleteDoc(doc(getDb(), COLLECTION, id));
}
