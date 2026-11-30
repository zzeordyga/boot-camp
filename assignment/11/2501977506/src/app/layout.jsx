import { Bricolage_Grotesque } from "next/font/google";
import { SettingsProvider } from "@/context/SettingsContext";
import "./globals.css";

const font = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Task Manager",
  description: "A real-time task manager built with Next.js and Firebase Firestore.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className={font.className}>
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
