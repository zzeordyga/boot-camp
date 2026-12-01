import "./globals.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
    title: "PostSpace",
    description:
        "A modern posts application built with Next.js and Firebase."
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <Navbar />

                <main className="main-content">
                    {children}
                </main>

                <Footer />
            </body>
        </html>
    );
}