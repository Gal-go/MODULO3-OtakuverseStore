import { createContext } from "react";
import useFavoritesStore from "../store/useFavoritesStore";

export const FavoritesContext = createContext({
    favorites: [],
    addFavorite: () => { },
    removeFavorite: () => { },
});

export function FavoritesProvider({ children }) {
    const { favorites, addFavorite, removeFavorite } = useFavoritesStore();

    return (
        <FavoritesContext.Provider
            value={{ favorites, addFavorite, removeFavorite }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}
