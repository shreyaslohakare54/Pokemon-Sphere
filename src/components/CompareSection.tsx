
import { useState } from "react";
import type { Pokemon } from "../types/pokemon";
import { getPokemon } from "../services/pokemonApi";

interface CompareSectionProps {
  pokemon: Pokemon[];
}

const statNames: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Attack",
  "special-defense": "Sp. Defense",
  speed: "Speed",
};

function getStat(
  pokemon: Pokemon,
  statName: string
) {
  return (
    pokemon.stats.find(
      (stat) => stat.stat.name === statName
    )?.base_stat ?? 0
  );
}


const CompareSection = ({ pokemon,}: CompareSectionProps) => {      

  const [firstName, setFirstName] = useState("");
  const [secondName, setSecondName] = useState("");

  const firstPokemon =
    pokemon.find((item) => item.name === firstName);

  const secondPokemon =
    pokemon.find((item) => item.name === secondName);

  const stats = [
    "hp",
    "attack",
    "defense",
    "special-attack",
    "special-defense",
    "speed",
  ];

  return (
    <section className="mt-16 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-blue-500">
          Compare
        </p>

        <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
          Compare Pokémon
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Compare the base statistics of two Pokémon.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_1fr] md:items-end">
        <div>
          <label
            htmlFor="first-pokemon"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            First Pokémon
          </label>

          <select
            id="first-pokemon"
            value={firstName}
            onChange={(event) =>
              setFirstName(event.target.value)
            }
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm capitalize outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="">
              Select Pokémon
            </option>

            {pokemon.map((item) => (
              <option
                key={item.id}
                value={item.name}
              >
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="hidden pb-2 text-center text-sm font-extrabold text-gray-400 md:block">
          VS
        </div>

        <div>
          <label
            htmlFor="second-pokemon"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Second Pokémon
          </label>

          <select
            id="second-pokemon"
            value={secondName}
            onChange={(event) =>
              setSecondName(event.target.value)
            }
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm capitalize outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="">
              Select Pokémon
            </option>

            {pokemon.map((item) => (
              <option
                key={item.id}
                value={item.name}
              >
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {firstPokemon && secondPokemon && (
        <div className="mt-10">
          <div className="grid grid-cols-2 gap-4 text-center">
            <PokemonHeader pokemon={firstPokemon} />
            <PokemonHeader pokemon={secondPokemon} />
          </div>

          <div className="mt-8 space-y-5">
            {stats.map((statName) => {
              const firstValue = getStat(
                firstPokemon,
                statName
              );

              const secondValue = getStat(
                secondPokemon,
                statName
              );

              return (
                <div key={statName}>
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                    <div className="text-right">
                      <span className="text-sm font-bold text-gray-800">
                        {firstValue}
                      </span>
                    </div>

                    <span className="text-xs font-bold uppercase text-gray-400">
                      {statNames[statName]}
                    </span>

                    <div>
                      <span className="text-sm font-bold text-gray-800">
                        {secondValue}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <div className="flex justify-end">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="ml-auto h-full rounded-full bg-blue-500"
                          style={{
                            width: `${Math.min(
                              (firstValue / 150) * 100,
                              100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-purple-500"
                          style={{
                            width: `${Math.min(
                              (secondValue / 150) * 100,
                              100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {(!firstPokemon || !secondPokemon) && (
        <div className="mt-8 rounded-2xl bg-gray-50 p-8 text-center">
          <p className="text-sm font-medium text-gray-500">
            Select two Pokémon to compare their stats.
          </p>
        </div>
      )}
    </section>
  );
}

interface PokemonHeaderProps {
  pokemon: Pokemon;
}

function PokemonHeader({
  pokemon,
}: PokemonHeaderProps) {
  const image =
    pokemon.sprites.other?.["official-artwork"]
      ?.front_default ??
    pokemon.sprites.front_default;

  return (
    <div>
      <div className="flex justify-center">
        <img
          src={image ?? ""}
          alt={pokemon.name}
          className="h-28 w-28 object-contain sm:h-36 sm:w-36"
        />
      </div>

      <h3 className="mt-2 text-lg font-extrabold capitalize text-gray-900">
        {pokemon.name}
      </h3>

      <p className="text-xs font-medium text-gray-400">
        {pokemon.id.toString().padStart(3, "0")}
      </p>
    </div>
  );
}

export default CompareSection;