import "./globals.css";

import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "AccessHub | Secure Authentication",
  description:
    "Firebase authentication and role-based access control.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />

          <main className="main-content">
            {children}
          </main>

          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}