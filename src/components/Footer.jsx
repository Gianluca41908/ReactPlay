import logo from '../assets/logo_reactplay4.png'
export default function Footer() {
    
    return (
        <div className="container-fluid bg-dark2 footer-shadow">
            <footer className="d-flex flex-wrap justify-content-evenly align-items-center pt-2 mt-4 border-top border-ice">
                <div className="col-md-4 d-flex align-items-center">
                    {/* <a href="/" className="mb-3 me-2 mb-md-0 text-light text-decoration-none lh-1" aria-label="Bootstrap">
                        <svg className="bi" width="30" height="24" aria-hidden="true">
                            <use xlinkHref="#bootstrap"></use>
                        </svg>
                    </a> */}
                    <span className="d-none d-md-inline mb-3 mb-md-0 c-ice fw-bold">© 2026 ReactPlay</span>
                </div>
                <img src={logo} alt="logo" className='w-pers ' />
                <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
                    <li className="ms-3">
                        <a className="c-ice" href="#" aria-label="Instagram">
                            <i className="bi bi-instagram fs-4"></i>
                        </a>
                    </li>
                    <li className="ms-3">
                        <a className="c-ice" href="#" aria-label="Facebook">
                            <i className="bi bi-facebook fs-4"></i>
                        </a>
                    </li>
                </ul>
            </footer>
        </div>
    )
}