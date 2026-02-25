import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Toaster } from "react-hot-toast";

export default function Layout() {
    return (
        <div className="d-flex flex-column min-vh-100" >
            <Toaster position="top-right" />
            <Header />

            {/* Contenuto centrale che cresce */}
            <div className="flex-grow-1 d-flex flex-column">
                <Outlet />
            </div>

            <Footer />
        </div>
    )
}