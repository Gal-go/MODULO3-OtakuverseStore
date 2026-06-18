import { createContext, useState, } from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children, }) {
    const [favorites, setFavorites] = useState([]);

    const addFavorite = (product) => {
        const exists = favorites.some(
            (fav) => fav.id === product.id
        );

        if (!exists) {
            setFavorites([...favorites, product]);
        }
    };

    const removeFavorite = (id) => {
        setFavorites(
            favorites.filter(
                (product) => product.id !== id
            )
        );
    };

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                addFavorite,
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}