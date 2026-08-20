import type { Pokemon } from "../types/pokemon";
import TypeBadge from "./TypeBadge";
import { useNavigate } from "react-router-dom";

interface PokemonCardProps {
  pokemon: Pokemon;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const PokemonCard = ({ pokemon, isFavorite, onToggleFavorite }: PokemonCardProps) => {
  const navigate = useNavigate();

  const image =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default;

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      normal: "from-gray-400 to-gray-500",
      fire: "from-red-500 to-orange-500",
      water: "from-blue-500 to-cyan-500",
      electric: "from-yellow-400 to-yellow-500",
      grass: "from-green-500 to-emerald-500",
      ice: "from-cyan-400 to-blue-300",
      fighting: "from-red-600 to-red-700",
      poison: "from-purple-500 to-violet-500",
      ground: "from-amber-600 to-yellow-600",
      flying: "from-indigo-400 to-blue-400",
      psychic: "from-pink-500 to-rose-500",
      bug: "from-lime-500 to-green-500",
      rock: "from-stone-500 to-stone-600",
      ghost: "from-purple-700 to-indigo-700",
      dragon: "from-indigo-600 to-purple-600",
      dark: "from-gray-800 to-gray-900",
      steel: "from-gray-400 to-slate-400",
      fairy: "from-pink-400 to-pink-300",
    };
    return colors[type] || "from-blue-500 to-blue-600";
  };

  const primaryType = pokemon.types[0]?.type.name || "normal";
  const gradientColor = getTypeColor(primaryType);

  return (
    <button
      type="button"
      onClick={() => navigate(`/pokemon/${pokemon.name}`)}
      className="group relative w-full overflow-hidden rounded-3xl border border-blue-200/80 bg-amber-50 p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-gray-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-100"
    >

      <div 
        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-linear-to-br ${gradientColor} opacity-10 transition-transform duration-500 group-hover:scale-125`}
      />

      <div className="relative flex items-center justify-between">
        <span className="rounded-full bg-gray-100/80 px-3 py-1 text-xs font-bold text-gray-500 backdrop-blur-sm">
          {pokemon.id.toString().padStart(3, "0")}
        </span>

        <span className="text-xs font-medium uppercase tracking-wider text-gray-300 opacity-0 transition-opacity group-hover:opacity-100">
          View Details
        </span>
      </div>

      <div className="relative mt-3 flex h-48 items-center justify-center">
        <div className="absolute h-40 w-40 rounded-full bg-linear-to-br from-gray-50 to-gray-100 transition-all duration-500 group-hover:scale-105 group-hover:from-blue-50 group-hover:to-purple-50" />

        <img
          src={image ?? ""}
          alt={pokemon.name}
          loading="lazy"
          className="relative z-10 h-44 w-44 object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <h2 className="relative mt-2 text-center text-xl font-extrabold capitalize text-gray-900">
        {pokemon.name}
      </h2>

      <div className="relative mt-3 flex justify-center gap-2">
        {pokemon.types.map((type) => (
          <TypeBadge key={type.slot} type={type.type.name} />
        ))}
      </div>

      <div className="relative mt-4 flex items-center justify-between">

        <button
          type="button"
          aria-label={
            isFavorite
              ? `Remove ${pokemon.name} from favorites`
              : `Add ${pokemon.name} to favorites`
          }
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite(pokemon.id);
          }}
          className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
            isFavorite
              ? "scale-110 text-red-500"
              : "text-gray-400 hover:scale-110 hover:text-red-500"
          }`}
        >

          <svg
            className={`h-6 w-6 transition-all duration-300 ${
              isFavorite ? "fill-red-500" : "fill-none stroke-current"
            }`}
            viewBox="0 0 24 24"
            strokeWidth={isFavorite ? "0" : "2"}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>

          
        </button>
      </div>
    </button>
  );
};

export default PokemonCard;