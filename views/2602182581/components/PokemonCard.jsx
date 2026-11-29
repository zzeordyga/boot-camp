
import Link from "next/link";
import styles from "../styles.module.css";

export default function PokemonCard({ pokemon }) {
    return (
        <article className={styles.card}>
            <span className={styles.pokemonId}>
                #{String(pokemon.id).padStart(3, "0")}
            </span>

            <div className={styles.imageContainer}>
                <img
                    src={pokemon.image}
                    alt={pokemon.name}
                    loading="lazy"
                    className={styles.pokemonImage}
                />
            </div>

            <h2 className={styles.pokemonName}>
                {pokemon.name}
            </h2>

            <Link
                href={`/2602182581/details?id=${pokemon.id}`}
                className={styles.detailButton}
            >
                View Details →
            </Link>
        </article>
    );
}
