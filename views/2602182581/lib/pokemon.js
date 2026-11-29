
const API_URL = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemonList(limit = 24) {
    const response = await fetch(
        `${API_URL}?limit=${limit}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch Pokémon.");
    }

    const data = await response.json();

    return data.results.map((pokemon) => {
        const id = Number(
            pokemon.url.split("/").filter(Boolean).pop()
        );

        return {
            id,
            name: pokemon.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
        };
    });
}

export async function getPokemonDetails(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch Pokémon details.");
    }

    return response.json();
}
