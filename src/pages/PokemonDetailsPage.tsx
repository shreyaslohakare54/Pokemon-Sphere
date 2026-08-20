import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getPokemon } from "../services/pokemonApi";
import type { Pokemon } from "../types/pokemon";

import LoadingSkeleton from "../components/LoadingSkeleton";
import PokemonModal from "../components/PokemonModal";
import ErrorState from "../components/ErrorState";

const PokemonDetailsPage = () => {
    const { name } = useParams();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadPokemon() {
    if (!name) {
      setError("Pokémon not found.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await getPokemon(
        name.toLowerCase()
      );

      setPokemon(data);
    } catch (error) {
      console.error(error);

      setError(
        "Pokémon not found. Check the URL and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPokemon();
  }, [name]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <LoadingSkeleton />
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
        <ErrorState
          message={error}
          onRetry={loadPokemon}
        />
      </div>
    );
  }

  return (
    <PokemonModal
      pokemon={pokemon}
      onClose={() => navigate("/")}
    />
  );
}


export default PokemonDetailsPage;