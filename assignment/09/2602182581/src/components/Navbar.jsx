"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <header className="navbar">
            <div className="container navbar-content">
                <Link href="/" className="brand">
                    Post<span>Space</span>
                </Link>

                <nav className="nav-links">
                    <Link
                        href="/"
                        className={pathname === "/" ? "active" : ""}
                    >
                        Home
                    </Link>

                    <Link
                        href="/posts"
                        className={pathname === "/posts" ? "active" : ""}
                    >
                        Posts
                    </Link>
                </nav>
            </div>
        </header>
    );
}