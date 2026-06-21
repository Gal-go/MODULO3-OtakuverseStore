import { create } from "zustand";

const useFavoritesStore = create((set) => ({
    favorites: [],

    addFavorite: (product) =>
        set((state) => {
            const exists = state.favorites.some(
                (fav) => fav.id === product.id
            );

            if (exists) return state;

            return {
                favorites: [
                    ...state.favorites,
                    product,
                ],
            };
        }),

    removeFavorite: (id) =>
        set((state) => ({
            favorites:
                state.favorites.filter(
                    (product) => product.id !== id
                ),
        })),
}));

export default useFavoritesStore;