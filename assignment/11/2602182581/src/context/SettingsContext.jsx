"use client";

import {
    createContext,
    useContext,
    useEffect,
} from "react";

import useLocalStorage from "@/hooks/useLocalStorage";
import { translations } from "@/utils/translations";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
    const [theme, setTheme] = useLocalStorage(
        "taskflow-theme",
        "light"
    );

    const [language, setLanguage] = useLocalStorage(
        "taskflow-language",
        "en"
    );

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    function toggleTheme() {
        setTheme((previousTheme) =>
            previousTheme === "light" ? "dark" : "light"
        );
    }

    function toggleLanguage() {
        setLanguage((previousLanguage) =>
            previousLanguage === "en" ? "id" : "en"
        );
    }

    const t = translations[language] || translations.en;

    return (
        <SettingsContext.Provider
            value={{
                theme,
                language,
                toggleTheme,
                toggleLanguage,
                t,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);

    if (!context) {
        throw new Error(
            "useSettings must be used inside SettingsProvider"
        );
    }

    return context;
}