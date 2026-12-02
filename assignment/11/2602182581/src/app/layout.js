import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    SettingsProvider,
} from "@/context/SettingsContext";

export const metadata = {
    title: "TaskFlow | Task Management",
    description:
        "A real-time task management application built with Next.js and Firebase.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <SettingsProvider>
                    <Navbar />

                    {children}

                    <Footer />
                </SettingsProvider>
            </body>
        </html>
    );
}