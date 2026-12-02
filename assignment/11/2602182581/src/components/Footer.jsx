"use client";

import { useSettings } from "@/context/SettingsContext";

export default function Footer() {
    const { t } = useSettings();

    return (
        <footer className="footer">
            <p>TaskFlow &copy; 2026. {t.footer}</p>
        </footer>
    );
}