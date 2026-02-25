import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useFavorites } from "../context/FavoritesContext";
import CardGame from "../components/CardGame";
import { useAuth } from "../context/AuthContext";
import useFetchSolution from "../hooks/useFetchSolution";

export default function ProfilePage() {
    const { user, updateProfile } = useAuth();
    const [name, setName] = useState(user.name);
    const [firstName, setFirstName] = useState(user.firstName || '');
    const [surname, setSurname] = useState(user.surname || '');
    const [avatar, setAvatar] = useState(user.avatar || '');
    const { favorites } = useFavorites();
    console.log(favorites)

    const ids = favorites.join(",");
    const apiKey = "d34c47c3b549472591cc824202824e57";

    const {
        data,
        loading,
        error,
        updateUrl
    } = useFetchSolution(null);

    console.log(data)

    useEffect(() => {
        if (!favorites.length) return;

        updateUrl(
            `https://api.rawg.io/api/games?ids=${ids}&key=${apiKey}`
        );
    }, [favorites]);

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        updateProfile({ name, firstName, surname, avatar });
        alert('Profilo aggiornato!')
    }

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatar(reader.result);
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="container-fluid align-items-center justify-content-center d-flex sfondo flex-grow-1 mt-5">
            <div className="row w-100 justify-content-center pt-5">
                <div className="col-12 col-md-4 justify-content-center align-items-center bg-gradiente-update shadow-lg">
                    <h1 className="text-center py-3 mb-3 font_obl fw-semibold c-ice">Il tuo profilo</h1>
                    <form className="ps-5 ms-5" onSubmit={handleUpdateProfile}>
                        <label className="form-label fw-bold c-ice">Nome utente</label>
                        <input
                            type="text"
                            className="form-control w-75 input-update"
                            placeholder="inserisci username"
                            autoComplete="current-username"
                            value={name}
                            onChange={(e) => setName(e.target.value)} />

                        <label className="form-label fw-bold c-ice">Nome</label>
                        <input
                            type="text"
                            className="form-control w-75 input-update"
                            placeholder="inserisci nome"
                            autoComplete="current-name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)} />

                        <label className="form-label fw-bold c-ice">Cognome</label>
                        <input
                            type="text"
                            className="form-control w-75 input-update"
                            placeholder="inserisci cognome"
                            autoComplete="current-surname"
                            value={surname}
                            onChange={(e) => setSurname(e.target.value)} />

                        <label className="form-label fw-bold c-ice">Avatar</label>
                        <input
                            type="file"
                            className="form-control w-75 input-update"
                            placeholder="allega immagine"
                            accept="image/*"
                            onChange={handleAvatarChange} />

                        <button type="submit" className="btn btn-dark mt-3 mb-5 bottone-update w-75">Aggiorna</button>
                    </form>
                </div>
                <div className="col-12 col-md-4 px-0 d-flex justify-content-center align-items-center shadow-lg bg-gradiente-update ">
                    {avatar && <img src={avatar} alt="" className="w-75" />}
                </div>
                <div class="col-12 col-md-12 bg-gradiente-update shadow-lg pb-5 mt-5 mb-5">
                    <h2 className="text-center py-3 mb-3 font_obl fw-semibold c-ice">I tuoi giochi preferiti</h2>
                    {loading && <p>Loading...</p>}
                    {error && <p>{error}</p>}
                    {data && (
                        <div className="row justify-content-evenly gap-3">
                            {data.results.map((game) => (
                                <CardGame className="" key={game.id} game={game} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
            
        </div>
    )
}