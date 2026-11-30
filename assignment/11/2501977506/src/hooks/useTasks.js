"use client";

import { useCallback, useEffect, useState } from "react";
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
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";

const COLLECTION = "tasks";

function toTask(snapshotDoc) {
  // "estimate" gives a usable timestamp for writes that haven't reached the server yet
  const data = snapshotDoc.data({ serverTimestamps: "estimate" });
  return {
    id: snapshotDoc.id,
    title: data.title ?? "",
    description: data.description ?? "",
    priority: data.priority ?? "medium",
    status: data.status ?? "todo",
    dueDate: data.dueDate ?? "",
    createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
  };
}

/**
 * Real-time CRUD for the Firestore "tasks" collection.
 * Returns { tasks, loading, error, addTask, updateTask, toggleTask, deleteTask }.
 */
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [error, setError] = useState(isFirebaseConfigured ? null : "notConfigured");

  // Real-time listener
  useEffect(() => {
    if (!db) return undefined;

    const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setTasks(snapshot.docs.map(toTask));
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error("Firestore listener error:", err);
        setError("loadError");
        setLoading(false);
      }
    );

    return unsubscribe; // stop listening on unmount
  }, []);

  const run = useCallback(async (action) => {
    try {
      await action();
      return true;
    } catch (err) {
      console.error(err);
      setError("saveError");
      return false;
    }
  }, []);

  const addTask = useCallback(
    ({ title, description = "", priority = "medium", dueDate = "" }) =>
      run(() =>
        addDoc(collection(db, COLLECTION), {
          title: title.trim(),
          description: description.trim(),
          priority,
          dueDate,
          status: "todo",
          createdAt: serverTimestamp(),
        })
      ),
    [run]
  );

  const updateTask = useCallback(
    (id, changes) => run(() => updateDoc(doc(db, COLLECTION, id), changes)),
    [run]
  );

  const toggleTask = useCallback(
    (task) =>
      run(() =>
        updateDoc(doc(db, COLLECTION, task.id), {
          status: task.status === "done" ? "todo" : "done",
        })
      ),
    [run]
  );

  const deleteTask = useCallback(
    (id) => run(() => deleteDoc(doc(db, COLLECTION, id))),
    [run]
  );

  return { tasks, loading, error, addTask, updateTask, toggleTask, deleteTask };
}
