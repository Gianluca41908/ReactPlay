import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "./FavoritesContext";
import toast from "react-hot-toast";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const register = (name, password) => {
        const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

        const userExists = storedUsers.find(u => u.name === name);
        if (userExists) {
            return { success: false, message: "Utente già esistente" };
        }

        const newUser = {
            id: Date.now(),
            name,
            password
        };

        const updatedUsers = [...storedUsers, newUser];
        localStorage.setItem("users", JSON.stringify(updatedUsers));

        return { success: true };
    };

    const login = (name, password) => {
        const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

        const foundUser = storedUsers.find(
            u => u.name === name && u.password === password
        );

        if (!foundUser) {
            return { success: false, message: "Credenziali errate" };
        }

        const loggedUser = {
            id: foundUser.id,
            name: foundUser.name,
            firstName: foundUser.firstName,
            surname: foundUser.surname,
            avatar: foundUser.avatar
        };

        localStorage.setItem("user", JSON.stringify(loggedUser));
        setUser(loggedUser);

        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
        toast.success("Logout effettuato con successo");
        navigate("/");
    };

    const updateProfile = (updates) => {
        if (!user) return;

        const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
        const updatedUsers = storedUsers.map(u =>
            u.id === user.id ? { ...u, ...updates } : u
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));

        const updatedUser = { ...user, ...updates };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);
    };

    return (
        <AuthContext.Provider
            value={{ user, login, logout, register, updateProfile }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}