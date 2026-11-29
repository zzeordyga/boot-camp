
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../styles.module.css";

export default function Navbar() {
    const pathname = usePathname();
    const basePath = "/2602182581";

    return (
        <header className={styles.navbar}>
            <div className={styles.navContainer}>
                <Link
                    href={basePath}
                    className={styles.logo}
                >
                    Poké<span>Dex</span> Explorer
                </Link>

                <nav className={styles.navLinks}>
                    <Link
                        href={basePath}
                        className={
                            pathname === basePath
                                ? styles.active
                                : ""
                        }
                    >
                        Home
                    </Link>

                    <Link
                        href={`${basePath}/details`}
                        className={
                            pathname === `${basePath}/details`
                                ? styles.active
                                : ""
                        }
                    >
                        Details
                    </Link>
                </nav>
            </div>
        </header>
    );
}
