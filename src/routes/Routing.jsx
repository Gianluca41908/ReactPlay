import { Route, Routes } from "react-router-dom";
import Layout from "../layout/Layout";
import Homepage from "../pages/Homepage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ErrorPage from "../pages/ErrorPage";
import GenrePage from "../pages/GenrePage";
import GamePage from "../pages/GamePage";
import ProfilePage from "../pages/ProfilePage";
import SearchPage from "../pages/SearchPage";
import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "../context/AuthContext";


export default function Routing() {
    const { login, register, user } = useAuth();


    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Homepage />} />
                <Route path="*" element={<ErrorPage />} />
                <Route path="/games/:genre" element={<GenrePage />} />
                <Route path="/games/:slug/:id" element={<GamePage />} />
                <Route
                    path="profile"
                    element={
                        <ProtectedRoute>
                            <ProfilePage />
                        </ProtectedRoute>
                    }
                />
                <Route path="/search" element={<SearchPage />} />
            </Route>
            <Route>
                <Route path="/login" element={<Login login={login} />} />
                <Route path="/register" element={<Register register={register} />} />
            </Route>
        </Routes>
    )
}