"use client";

import {
    ListChecks,
    Moon,
    Sun,
    Languages,
} from "lucide-react";

import { useSettings } from "@/context/SettingsContext";

export default function Navbar() {
    const {
        theme,
        language,
        toggleTheme,
        toggleLanguage,
    } = useSettings();

    return (
        <header className="navbar">
            <div className="navbar-container">
                <div className="brand">
                    <ListChecks size={28} />
                    <span>TaskFlow</span>
                </div>

                <div className="navbar-actions">
                    <button
                        className="icon-button language-button"
                        onClick={toggleLanguage}
                        aria-label="Change language"
                    >
                        <Languages size={18} />
                        {language.toUpperCase()}
                    </button>

                    <button
                        className="icon-button"
                        onClick={toggleTheme}
                        aria-label="Change theme"
                    >
                        {theme === "light" ? (
                            <Moon size={20} />
                        ) : (
                            <Sun size={20} />
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}