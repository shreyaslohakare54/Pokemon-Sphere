import { useEffect, useState, useCallback } from 'react'
import { getPokemon, getPokemonList, getPokemonByType } from './services/pokemonApi'
import type { Pokemon } from './types/pokemon'
import PokemonGrid from './components/PokemonGrid'
import LoadingSkeleton from './components/LoadingSkeleton'
import SearchBar from './components/SearchBar'
import TypeFilter from './components/TypeFilter'
import ErrorState from "./components/ErrorState"
import EmptyState from "./components/EmptyState"
import useFavorites from "./hooks/useFavorites"
import CompareSection from "./components/CompareSection"

const App = () => {
  const [pokemon, setPokemon] = useState<Pokemon[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [offset, setOffset] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)

  const [searchMode, setSearchMode] = useState(false)
  const [selectedType, setSelectedType] = useState("all")
  const [currentQuery, setCurrentQuery] = useState("")
  const [showFavorites, setShowFavorites] = useState(false);

  const { favorites, toggleFavorite, isFavorite,} = useFavorites();

  const loadPokemon = useCallback(async () => {
    try {
      setLoading(true)
      setError("")
      const listData = await getPokemonList(20, 0)
      const pokemonDetails = await Promise.all(
        listData.results.map((item) => getPokemon(item.name))
      )
      setPokemon(pokemonDetails)
      setOffset(20)
      setHasMore(listData.next !== null)
    } catch (error) {
      console.error(error)
      setError("Failed to load Pokemon.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadPokemon()
  }, [loadPokemon])

  async function loadMorePokemon() {
    try {
      setLoadingMore(true)
      setError("")

      const listData = await getPokemonList(20, offset)

      const pokemonDetails = await Promise.all(
        listData.results.map((item) => getPokemon(item.name))
      )

      setPokemon((currentPokemon) => [
        ...currentPokemon,
        ...pokemonDetails,
      ])

      setOffset((currentOffset) => currentOffset + 20)
      setHasMore(listData.next !== null)
    } catch (error) {
      console.error(error)
      setError("Failed to load more Pokemon.")
    } finally {
      setLoadingMore(false)
    }
  }

  async function handleSearch(query: string) {
    setCurrentQuery(query)

    if (!query.trim()) {
      setSearchMode(false)
      setSelectedType("all")
      await loadPokemon()
      return
    }

    try {
      setLoading(true)
      setError("")
      setSearchMode(true)
      setSelectedType("all")

      const result = await getPokemon(query.toLowerCase().trim())

      setPokemon([result])
      setHasMore(false)
    } catch (error) {
      console.error(error)
      setPokemon([])
      setError("Pokemon not found. Try searching for another Pokemon.")
    } finally {
      setLoading(false)
    }
  }

  async function handleTypeChange(type: string) {
    setSelectedType(type)

    setSearchMode(false)
    setCurrentQuery("")

    if (type === "all") {
      await loadPokemon()
      return
    }

    try {
      setLoading(true)
      setError("")

      const typeData = await getPokemonByType(type)
      const pokemonDetails = await Promise.all(
        typeData.pokemon
          .slice(0, 20)
          .map((item: any) => getPokemon(item.pokemon.name))
      )

      setPokemon(pokemonDetails)
      setHasMore(typeData.pokemon.length > 20)
    } catch (error) {
      console.error(error)
      setPokemon([])
      setError("Failed to load Pokemon of this type.")
    } finally {
      setLoading(false)
    }
  }

  async function handleRetry() {
    if (currentQuery.trim()) {
      await handleSearch(currentQuery);
      return;
    }

    if (selectedType !== "all") {
      await handleTypeChange(selectedType);
      return;
    }

    await loadPokemon();
  }

  function handleFavoritesToggle() {
    setShowFavorites((current) => !current);
    setSearchMode(false);
    setCurrentQuery("");
    setSelectedType("all");
  } 

  const displayedPokemon = showFavorites ? pokemon.filter((item) => favorites.includes(item.id)) : pokemon;

  return (
    <div className="min-h-screen bg-blue-100">
      <header>
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-5 sm:px-6 sm:py-7">
          <img src="/pokemon-logo.png" alt="Pokemon" className="h-20 w-50 cursor-pointer object-contain" onClick={() => window.location.reload()}/>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Pokemon Explorer
            </h1>
            <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
              Explore the world of Pokemon
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:py-10">
        <SearchBar onSearch={handleSearch} />
        <div className="mb-6 flex items-center gap-3">
        <button type="button" onClick={handleFavoritesToggle}
          className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
            showFavorites
              ? "bg-red-500 text-white shadow-md"
              : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
          }`}
        >
          {showFavorites ? "♥ Favorites" : "♡ Favorites"}
        </button>

        {showFavorites && (
          <span className="text-sm text-gray-500"> {favorites.length} saved </span>
        )}
      </div>
        <TypeFilter selectedType={selectedType} onTypeChange={handleTypeChange} />

        {loading && <LoadingSkeleton />}
        
        {!loading && error && ( <ErrorState message={error} onRetry={handleRetry} />)}

        {!loading && !error && displayedPokemon.length > 0 && (
          <>
          <PokemonGrid pokemon={displayedPokemon} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />
            {hasMore && !searchMode && selectedType === "all" && (
              <div className="mt-10 flex justify-center">
                <button onClick={loadMorePokemon} disabled={loadingMore} 
                  className="rounded-xl cursor-pointer bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loadingMore ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </>
        )}

        {!loading && !error && displayedPokemon.length === 0 && (
          <EmptyState title={ showFavorites ? "No favorites yet" : "No Pokémon found"}
          message={ showFavorites ? "Tap the heart on a Pokémon to save it here." : "Try searching for a different Pokémon." }
          />
        )}
      <CompareSection pokemon={pokemon} />
      </main>
      
   
      <footer className="mt-16 border-t border-blue-600 bg-blue-300 px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <span className="text-sm font-medium text-gray-700">
            Pokemon Explorer
          </span>

          <p className="text-xs text-gray-800">
            Data from{" "}
            <a href="https://pokeapi.co" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline underline-offset-2 hover:text-gray-700">
              PokéAPI
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App