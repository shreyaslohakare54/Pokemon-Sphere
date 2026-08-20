interface TypeBadgeProps {
  type: string;
}

const typeColors: Record<string, string> = {
  normal: "bg-gray-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  electric: "bg-yellow-400 text-gray-900",
  grass: "bg-green-500",
  ice: "bg-cyan-400 text-gray-900",
  fighting: "bg-red-600",
  poison: "bg-purple-500",
  ground: "bg-amber-600",
  flying: "bg-indigo-400",
  psychic: "bg-pink-500",
  bug: "bg-lime-500 text-gray-900",
  rock: "bg-stone-500",
  ghost: "bg-violet-600",
  dragon: "bg-indigo-700",
  dark: "bg-gray-800",
  steel: "bg-slate-500",
  fairy: "bg-pink-400",
};

const TypeBadge = ({ type }: TypeBadgeProps) => {
  const color = typeColors[type] ?? "bg-gray-400";
  
  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium capitalize text-white ${color}`}>
      {type}
    </span>
  );
}

export default TypeBadge
