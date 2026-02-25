import { useState } from "react";
import { useNavigate } from "react-router-dom"

export default function SearchBar() {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [ariaInvalid, setAriaInvalid] = useState(null);

    const handleSearch = (e) => {
        e.preventDefault();
        if (typeof search === 'string' && search.trim().length !==0){
            navigate(`/search?query=${search}`)
            setSearch('')
        } else {
            setAriaInvalid(true)
        }
    }

    return (
        <form onSubmit={handleSearch} className="py-1 px-2 d-flex">
            <input
                type="text"
                name="search"
                placeholder={ariaInvalid ? 'Devi cercare qualcosa' : 'Search a game'}
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                aria-invalid={ariaInvalid}
                className="bg-dark2 c-ice border-blue me-1 input-search"
            />
            <button type="sumbmit" className="btn btn-search">GO</button>
        </form>
    )
}