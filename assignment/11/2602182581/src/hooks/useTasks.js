"use client";

import { useState, useEffect } from "react";

import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where,
    onSnapshot,
    serverTimestamp,
} from "firebase/firestore";

import {
    onAuthStateChanged,
    signInAnonymously,
} from "firebase/auth";

import { db, auth } from "@/lib/firebase";

export default function useTasks() {
    const [tasks, setTasks] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(
            auth,
            async (currentUser) => {
                if (currentUser) {
                    setUser(currentUser);
                } else {
                    setUser(null);
                    setTasks([]);

                    try {
                        await signInAnonymously(auth);
                    } catch (error) {
                        setError(error.message);
                        setLoading(false);
                    }
                }
            },
            (error) => {
                setError(error.message);
                setLoading(false);
            }
        );

        return unsubscribe;
    }, []);

    useEffect(() => {
        if (!user) return;

        const tasksQuery = query(
            collection(db, "tasks"),
            where("userId", "==", user.uid)
        );

        const unsubscribe = onSnapshot(
            tasksQuery,
            (snapshot) => {
                const taskData = snapshot.docs.map((document) => ({
                    id: document.id,
                    ...document.data(),
                }));

                setTasks(taskData);
                setLoading(false);
                setError("");
            },
            (error) => {
                setError(error.message);
                setLoading(false);
            }
        );

        return unsubscribe;
    }, [user]);

    async function addTask(title, description) {
        if (!user) {
            throw new Error("Authentication is not ready.");
        }

        await addDoc(collection(db, "tasks"), {
            title: title.trim(),
            description: description.trim(),
            completed: false,
            userId: user.uid,
            createdAt: serverTimestamp(),
        });
    }

    async function updateTask(id, updates) {
        await updateDoc(doc(db, "tasks", id), updates);
    }

    async function deleteTask(id) {
        await deleteDoc(doc(db, "tasks", id));
    }

    async function toggleTask(task) {
        await updateTask(task.id, {
            completed: !task.completed,
        });
    }

    return {
        tasks,
        loading,
        error,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
    };
}