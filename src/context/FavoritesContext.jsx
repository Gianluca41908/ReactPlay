import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState(null);

    // Carica quando cambia utente
    useEffect(() => {
        if (!user) {
        setFavorites([]);
        return;
    }
        const stored = localStorage.getItem(`favorites_${user.id}`);
        setFavorites(stored ? JSON.parse(stored) : []);
    }, [user]);

    // Salva quando cambiano
    useEffect(() => {
        if (!user || favorites === null) return;

        localStorage.setItem(
            `favorites_${user.id}`,
            JSON.stringify(favorites)
        );
    }, [favorites, user]);

    const toggleFavorite = (gameId) => {
        setFavorites(prev => {
            if (!prev) return [gameId];

            return prev.includes(gameId)
                ? prev.filter(id => id !== gameId)
                : [...prev, gameId];
        });
    };

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    return useContext(FavoritesContext);
}
