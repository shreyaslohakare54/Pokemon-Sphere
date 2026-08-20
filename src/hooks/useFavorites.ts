import { useEffect, useState } from "react";

const STORAGE_KEY = "pokemon-favorites";

function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(favorites)
    );
  }, [favorites]);

  function toggleFavorite(id: number) {
    setFavorites((currentFavorites) => {
      if (currentFavorites.includes(id)) {
        return currentFavorites.filter(
          (favoriteId) => favoriteId !== id
        );
      }

      return [...currentFavorites, id];
    });
  }

  function isFavorite(id: number) {
    return favorites.includes(id);
  }

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}

export default useFavorites;