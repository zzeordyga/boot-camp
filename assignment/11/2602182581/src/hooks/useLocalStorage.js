"use client";

import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(initialValue);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        try {
            const storedValue = localStorage.getItem(key);

            if (storedValue !== null) {
                setValue(JSON.parse(storedValue));
            }
        } catch (error) {
            console.error("Failed to read localStorage:", error);
        }

        setIsReady(true);
    }, [key]);

    useEffect(() => {
        if (!isReady) return;

        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Failed to save localStorage:", error);
        }
    }, [key, value, isReady]);

    return [value, setValue];
}