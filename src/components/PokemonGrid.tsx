import PokemonCard from './PokemonCard'
import type { Pokemon } from '../types/pokemon'

interface PokemonGridProps {
  pokemon: Pokemon[];
  isFavorite: (id: number) => boolean;
  onToggleFavorite: (id: number) => void;
}

const PokemonGrid = ({pokemon, isFavorite, onToggleFavorite,}: PokemonGridProps) => {
  return (
    <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
      {
        pokemon.map((item) => (
            <PokemonCard key={item.id} pokemon={item} isFavorite={isFavorite(item.id)} onToggleFavorite={onToggleFavorite} />
        ))
      }
    </div>
  )
}

export default PokemonGrid
