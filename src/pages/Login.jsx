import { useState } from "react"
import { useNavigate, Link } from "react-router-dom";
import oblivion from '../assets/oblivion_remastered_sm.jpg'
import toast from "react-hot-toast";

export default function Login({ login }) {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const result = login(name, password);
        console.log(result);

        if (!result.success) {
            toast.error('Credenziali errate');
            return;
        }

        toast.success('Login effettuato con successo');
        navigate('/');
    }

    return (
        <div className="container-fluid align-items-center justify-content-center d-flex bg-orange min-vh-100">
            <div className="row w-100 justify-content-center">
                <div className="col-12 col-md-5 justify-content-center align-items-center bg-gradiente-login shadow-lg">
                    <Link to={'/'}><i className="bi bi-house-fill fs-66"></i></Link>
                    <h1 className="text-center py-3 mb-3 font_obl fw-semibold c-red">ACCEDI</h1>
                    <form className="ps-5 ms-5" onSubmit={handleLogin}>
                        <label className="form-label fw-bold c-red">Nome utente</label>
                        <input
                            type="text"
                            className="form-control w-md-50 w-75 input"
                            placeholder="inserisci nome"
                            autoComplete="current-username"
                            value={name}
                            onChange={(e) => setName(e.target.value)} />
                        <label className="form-label fw-bold mt-3 c-red">Password</label>
                        <input
                            type="password"
                            className="form-control w-md-50 w-75 input"
                            placeholder="inserisci password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} />

                        <button type="submit" className="btn btn-dark mt-3 mb-5 bottone">Accedi</button>
                    </form>
                </div>
                <div className="col-12 col-md-5 px-0 justify-content-center shadow-lg">
                    <img src={oblivion} alt="" className="w-100" />
                </div>
            </div>
        </div>
    )
}