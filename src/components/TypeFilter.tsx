interface TypeFilterProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
}

const types = [
  "all",
  "normal",
  "fire",
  "water",
  "grass",
  "electric",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
];

const typeColors: Record<string, string> = {
  all: "bg-gray-800",
  normal: "bg-gray-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  grass: "bg-green-500",
  electric: "bg-yellow-400",
  ice: "bg-cyan-400",
  fighting: "bg-red-700",
  poison: "bg-purple-500",
  ground: "bg-amber-600",
  flying: "bg-indigo-400",
  psychic: "bg-pink-500",
  bug: "bg-lime-500",
  rock: "bg-yellow-700",
  ghost: "bg-violet-700",
  dragon: "bg-indigo-600",
  dark: "bg-neutral-700",
  steel: "bg-slate-400",
  fairy: "bg-pink-300",
};

function TypeFilter({ selectedType, onTypeChange }: TypeFilterProps) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-gray-800">
          Filter by Type
        </h2>
       
      </div>

      <div
        className="flex gap-2 overflow-x-auto pb-1 [scrollbar-] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {types.map((type) => {
          const isActive = selectedType === type;

          return (
            <button
              key={type}
              onClick={() => onTypeChange(type)}
              className={`flex items-center gap-1.5 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium capitalize transition-all duration-200 ${
                isActive
                  ? "border-transparent bg-gray-900 text-white shadow-sm"
                  : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:text-gray-800"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${typeColors[type]} ${
                  isActive ? "opacity-100" : "opacity-60"
                }`}
              />
              {type}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TypeFilter;