import { createContext, useContext, useEffect, useState } from "react";

const TvShowsContext = createContext();

export const useTvShowsContext = () => useContext(TvShowsContext);

export const TvShowsProvider = ({ children }) => {
  const [favorites, setFavourites] = useState([]);

  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites");
    if (storedFavs) {
      setFavourites(JSON.parse(storedFavs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (tvShow) => {
    setFavourites(prev => [...prev, tvShow]);
  };

  const removeFromFavorites = (tvShowId) => {
    setFavourites(prev => prev.filter(tvShow => tvShow.id !== tvShowId));
  };

  const isFavorite = (tvShowId) => {
    return favorites.some(tvShow => tvShow.id === tvShowId);
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite
  };

  return (
    <TvShowsContext.Provider value={value}>
      {children}
    </TvShowsContext.Provider>
  );
};