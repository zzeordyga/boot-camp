
"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getPokemonDetails } from "../lib/pokemon";
import styles from "../styles.module.css";

function PokemonDetails() {
    const searchParams = useSearchParams();
    const id = searchParams.get("id") || "1";

    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadDetails() {
            setLoading(true);
            setError("");
            setPokemon(null);

            try {
                const data = await getPokemonDetails(id);

                if (active) {
                    setPokemon(data);
                }
            } catch (error) {
                if (active) {
                    setError(error.message);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadDetails();

        return () => {
            active = false;
        };
    }, [id]);

    return (
        <div className={styles.container}>
            <Link
                href="/2602182581"
                className={styles.backLink}
            >
                ← Back to Collection
            </Link>

            {loading ? (
                <p className={styles.message}>
                    Loading Pokémon details...
                </p>
            ) : error ? (
                <p className={styles.message} role="alert">
                    {error}
                </p>
            ) : pokemon && (
                <section className={styles.detailGrid}>
                    <div className={styles.detailImage}>
                        <img
                            src={
                                pokemon.sprites.other[
                                    "official-artwork"
                                ].front_default ||
                                pokemon.sprites.front_default
                            }
                            alt={pokemon.name}
                        />
                    </div>

                    <div className={styles.detailContent}>
                        <span className={styles.eyebrow}>
                            POKÉMON #{String(pokemon.id)
                                .padStart(3, "0")}
                        </span>

                        <h1>{pokemon.name}</h1>

                        <div className={styles.types}>
                            {pokemon.types.map(({ type }) => (
                                <span
                                    key={type.name}
                                    className={styles.typeBadge}
                                >
                                    {type.name}
                                </span>
                            ))}
                        </div>

                        <div className={styles.attributes}>
                            <div>
                                <span>Height</span>
                                <strong>
                                    {pokemon.height / 10} m
                                </strong>
                            </div>

                            <div>
                                <span>Weight</span>
                                <strong>
                                    {pokemon.weight / 10} kg
                                </strong>
                            </div>

                            <div>
                                <span>Base Experience</span>
                                <strong>
                                    {pokemon.base_experience}
                                </strong>
                            </div>
                        </div>

                        <h2>Abilities</h2>

                        <div className={styles.types}>
                            {pokemon.abilities.map(
                                ({ ability }) => (
                                    <span
                                        key={ability.name}
                                        className={styles.typeBadge}
                                    >
                                        {ability.name}
                                    </span>
                                )
                            )}
                        </div>

                        <h2>Base Statistics</h2>

                        {pokemon.stats.map((item) => (
                            <div
                                key={item.stat.name}
                                className={styles.statRow}
                            >
                                <div className={styles.statLabel}>
                                    <span>{item.stat.name}</span>
                                    <strong>{item.base_stat}</strong>
                                </div>

                                <div className={styles.statTrack}>
                                    <div
                                        className={styles.statFill}
                                        style={{
                                            width: `${Math.min(
                                                item.base_stat / 255 * 100,
                                                100
                                            )}%`
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

export default function DetailsPage() {
    return (
        <Suspense fallback={<p>Loading details...</p>}>
            <PokemonDetails />
        </Suspense>
    );
}
