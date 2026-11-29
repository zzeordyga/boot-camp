
import styles from "../styles.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <p>
                © {new Date().getFullYear()} PokéDex Explorer
            </p>

            <p>
                Developed by Terrence Reinhardt Kanter
                — 2602182581
            </p>

            <p>
                Pokémon data provided by{" "}
                <a
                    href="https://pokeapi.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    PokéAPI
                </a>
            </p>
        </footer>
    );
}
