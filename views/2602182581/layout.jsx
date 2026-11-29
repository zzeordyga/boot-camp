
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import styles from "./styles.module.css";

export default function PokemonLayout({ children }) {
    return (
        <div className={styles.app}>
            <Navbar />

            <main className={styles.main}>
                {children}
            </main>

            <Footer />
        </div>
    );
}
