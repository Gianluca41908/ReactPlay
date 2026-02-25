import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import gta from '../assets/gta_sm.jpg';
import toast from "react-hot-toast";


export default function Register({ register }) {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();

        const result = register(name, password);
        if (!result.success) {
            toast.error(result.message);
            return;
        }

        toast.success('Registrazione completata!');
        navigate('/login');
    };

    return (
        <div className="container-fluid align-items-center justify-content-center d-flex bg-blue min-vh-100">
            <div className="row w-100 justify-content-center">
                <div className="col-12 col-md-5 justify-content-center align-items-center bg-gradiente shadow-lg">
                    <Link to={'/'}><i className="bi bi-house-fill fs-66 c-blue"></i></Link>
                    <h1 className="text-center py-3 mb-3 font_obl fw-semibold c-blue">REGISTRATI</h1>
                    <form className="ps-5 ms-5" onSubmit={handleRegister}>
                        <label className="form-label fw-bold c-blue">Nome utente</label>
                        <input
                            type="text"
                            className="form-control w-md-50 w-75 input-r"
                            placeholder="inserisci nome"
                            autoComplete="current-username"
                            value={name}
                            onChange={(e) => setName(e.target.value)} />
                        <label className="form-label fw-bold mt-3 c-blue">Password</label>
                        <input
                            type="password"
                            className="form-control w-md-50 w-75 input-r"
                            placeholder="inserisci password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} />

                        <button type="submit" className="btn btn-dark mt-3 mb-5 bottone-r">Registrati</button>
                    </form>
                </div>
                <div className="col-12 col-md-5 px-0 justify-content-center shadow-lg">
                    <img src={gta} alt="" className="w-100" />
                </div>
            </div>
        </div>
    )
}