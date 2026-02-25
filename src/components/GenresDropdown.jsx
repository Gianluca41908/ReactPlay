import useFetchSolution from "../hooks/useFetchSolution";
import { NavDropdown } from "react-bootstrap";
import { Link } from 'react-router';

export default function GenresDropdown() {
    const { data, loading, error, updateUrl } = useFetchSolution('https://api.rawg.io/api/genres?key=d34c47c3b549472591cc824202824e57');
    return (
        <NavDropdown title='Categorie' id="basic-nav-dropdown" className="fw-bold fs-5 c-lblue bg-dark2">
            {data && data.results.map((genre) => (
                <NavDropdown.Item className="c-lblue bg-dark2" key={genre.id} as={Link} to={`/games/${genre.slug}`}>{genre.name}</NavDropdown.Item>
            ))}
        </NavDropdown>
    )
}