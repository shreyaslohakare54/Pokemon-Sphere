import type {Pokemon, PokemonListResponse,} from "../types/pokemon";

const API_URL = "https://pokeapi.co/api/v2";

export async function getPokemonList(
    limit: number = 20,
    offset: number = 0
): Promise<PokemonListResponse> {
    const response = await fetch (
        `${API_URL}/pokemon?limit=${limit}&offset=${offset}`
    );
    if(!response.ok) {
        throw new Error("Failed to fetch Pokemon List");
    }

    return response.json();
}

export async function getPokemon(
    nameOrId: string | number 
) : Promise<Pokemon> {
    const response = await fetch(
        `${API_URL}/pokemon/${nameOrId}`
    );

    if(!response.ok) {
        throw new Error("Pokemon not found");
    }
    return response.json();
}

export async function getPokemonByType(type: string) {
  const response = await fetch(
    `${API_URL}/type/${type}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Pokémon by type");
  }

  return response.json();
}