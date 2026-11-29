
"use client";

import {
    useState,
    useEffect,
    useRef,
    useMemo
} from "react";

import { getPokemonList } from "./lib/pokemon";
import PokemonCard from "./components/PokemonCard";
import styles from "./styles.module.css";

export default function PokemonPage() {
    const [pokemon, setPokemon] = useState([]);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("id_asc");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const searchRef = useRef(null);

    useEffect(() => {
        let active = true;

        async function loadPokemon() {
            try {
                const data = await getPokemonList(24);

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

        loadPokemon();

        return () => {
            active = false;
        };
    }, []);

    const filteredPokemon = useMemo(() => {
        const result = pokemon.filter((item) =>
            item.name.toLowerCase().includes(
                search.trim().toLowerCase()
            )
        );

        switch (sort) {
            case "name_asc":
                return result.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );

            case "name_desc":
                return result.sort((a, b) =>
                    b.name.localeCompare(a.name)
                );

            case "id_desc":
                return result.sort((a, b) => b.id - a.id);

            default:
                return result.sort((a, b) => a.id - b.id);
        }
    }, [pokemon, search, sort]);

    function clearFilters() {
        setSearch("");
        setSort("id_asc");
        searchRef.current?.focus();
    }

    return (
        <div className={styles.container}>
            <section className={styles.hero}>
                <span className={styles.eyebrow}>
                    DISCOVER THE POKÉMON WORLD
                </span>

                <h1>Explore. Discover. Collect.</h1>

                <p>
                    Discover your favorite Pokémon and
                    explore their unique abilities,
                    characteristics, and statistics.
                </p>

                <button
                    className={styles.primaryButton}
                    onClick={() => searchRef.current?.focus()}
                >
                    Explore Pokémon
                </button>
            </section>

            <section className={styles.collection}>
                <div className={styles.sectionHeader}>
                    <div>
                        <h2>Pokémon Collection</h2>

                        <p>
                            Discover the original Pokémon.
                        </p>
                    </div>
                </div>

                <div className={styles.filters}>
                    <input
                        ref={searchRef}
                        type="search"
                        placeholder="Search Pokémon..."
                        aria-label="Search Pokémon"
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                        className={styles.searchInput}
                    />

                    <select
                        value={sort}
                        aria-label="Sort Pokémon"
                        onChange={(event) =>
                            setSort(event.target.value)
                        }
                        className={styles.sortSelect}
                    >
                        <option value="id_asc">
                            Number: Low to High
                        </option>

                        <option value="id_desc">
                            Number: High to Low
                        </option>

                        <option value="name_asc">
                            Name: A–Z
                        </option>

                        <option value="name_desc">
                            Name: Z–A
                        </option>
                    </select>

                    <button
                        onClick={clearFilters}
                        className={styles.clearButton}
                    >
                        Clear Filters
                    </button>
                </div>

                {loading ? (
                    <p className={styles.message}>
                        Loading Pokémon...
                    </p>
                ) : error ? (
                    <p className={styles.message} role="alert">
                        {error}
                    </p>
                ) : (
                    <>
                        <p className={styles.resultCount}>
                            Showing {filteredPokemon.length} of{" "}
                            {pokemon.length} Pokémon
                        </p>

                        <div className={styles.grid}>
                            {filteredPokemon.map((item) => (
                                <PokemonCard
                                    key={item.id}
                                    pokemon={item}
                                />
                            ))}
                        </div>

                        {filteredPokemon.length === 0 && (
                            <p className={styles.message}>
                                No matching Pokémon found.
                            </p>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}
