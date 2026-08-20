import type { Pokemon } from "../types/pokemon";
import TypeBadge from "./TypeBadge";

interface PokemonModalProps {
  pokemon: Pokemon;
  onClose: () => void;
}

const statNames: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Attack",
  "special-defense": "Sp. Defense",
  speed: "Speed",
};

const PokemonModal = ({ pokemon, onClose }: PokemonModalProps) => {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", }} >
        <style>{`.relative::-webkit-scrollbar {display: none;}`}</style>

        <button className="absolute right-4 top-4 flex h-10 w-10 pb-1 cursor-pointer items-center justify-center rounded-full bg-white/90 text-2xl text-gray-600 shadow-lg transition-all hover:bg-white hover:scale-110 hover:shadow-xl"
          onClick={onClose}
          aria-label="Close" >
          ×
        </button>

        <div className={`-mx-6 -mt-6 rounded-t-3xl bg-linear-to-r ${gradientColor} px-6 pb-8 pt-6 sm:-mx-8 sm:-mt-8 sm:px-8`} >
          <div className="text-center">
            
            <h2 className="mt-4 text-4xl font-bold capitalize text-white drop-shadow-lg">
              {pokemon.name}
            </h2>

            <div className="mt-4 flex justify-center gap-2">
              {pokemon.types.map((type) => (
                <TypeBadge key={type.slot} type={type.type.name} />
              ))}
            </div>
          </div>
        </div>

        <div className="relative -mt-16 flex justify-center">
          <div className="rounded-full bg-white/90 p-4 shadow-xl backdrop-blur-sm">
            <img
              src={image ?? ""}
              alt={pokemon.name}
              className="h-56 w-56 object-contain transition-transform hover:scale-105"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-linear-to-br from-gray-50 to-gray-100 p-4 text-center shadow-sm transition hover:shadow-md">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Height
            </p>
            <p className="mt-1 text-lg font-bold text-gray-800">
              {pokemon.height / 10}m
            </p>
          </div>

          <div className="rounded-2xl bg-linear-to-br from-gray-50 to-gray-100 p-4 text-center shadow-sm transition hover:shadow-md">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Weight
            </p>
            <p className="mt-1 text-lg font-bold text-gray-800">
              {pokemon.weight / 10}kg
            </p>
          </div>

          <div className="rounded-2xl bg-linear-to-br from-gray-50 to-gray-100 p-4 text-center shadow-sm transition hover:shadow-md">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Abilities
            </p>
            <p className="mt-1 text-lg font-bold text-gray-800">
              {pokemon.abilities.length}
            </p>
          </div>

          <div className="rounded-2xl bg-linear-to-br from-gray-50 to-gray-100 p-4 text-center shadow-sm transition hover:shadow-md">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Moves
            </p>
            <p className="mt-1 text-lg font-bold text-gray-800">
              {pokemon.moves.length}
            </p>
          </div>
        </div>

        <section className="mt-8">
          <h3 className="text-lg font-bold text-gray-900">
            Abilities
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {pokemon.abilities.map((item) => (
              <span className="rounded-xl bg-linear-to-r from-blue-50 to-indigo-50 px-4 py-2 text-sm font-medium capitalize text-blue-700 shadow-sm transition hover:shadow-md"
                key={item.slot} >
                {item.ability.name.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h3 className="text-lg font-bold text-gray-900">
            Base Stats
          </h3>
          <div className="mt-4 space-y-3">
            {pokemon.stats.map((stat) => {
              const percentage = Math.min((stat.base_stat / 150) * 100, 100);
              const getStatColor = (value: number) => {
                if (value >= 120) return "bg-gradient-to-r from-green-400 to-emerald-500";
                if (value >= 80) return "bg-gradient-to-r from-blue-400 to-blue-500";
                if (value >= 50) return "bg-gradient-to-r from-yellow-400 to-orange-400";
                return "bg-gradient-to-r from-red-400 to-red-500";
              };

              return (
                <div key={stat.stat.name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium text-gray-600">
                      {statNames[stat.stat.name] ?? stat.stat.name}
                    </span>
                    <span className="font-bold text-gray-900">
                      {stat.base_stat}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                    <div className={`h-full rounded-full transition-all duration-700 ease-out ${getStatColor(stat.base_stat)}`}
                      style={{ width: `${percentage}%`, }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-8 pb-2">
          <h3 className="text-lg font-bold text-gray-900">
            Moves
          </h3>
          <div className="mt-3 flex max-h-40 flex-wrap gap-2 overflow-y-auto" style={{ scrollbarWidth: "none", msOverflowStyle: "none", }} >
            <style>
              {`.flex-wrap::-webkit-scrollbar { display: none; }`}
            </style>
            {pokemon.moves.slice(0, 20).map((item) => (
              <span className="rounded-xl bg-linear-to-br from-gray-100 to-gray-200 px-3.5 py-2 text-sm capitalize text-gray-700 shadow-sm transition hover:shadow-md hover:scale-105"
                key={item.move.name} >
                {item.move.name.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PokemonModal;