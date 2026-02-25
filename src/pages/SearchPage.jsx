import { useSearchParams } from "react-router-dom"
import useFetchSolution from "../hooks/useFetchSolution";
import CardGame from "../components/CardGame";

export default function SearchPage() {
    let [searchParams] = useSearchParams();
    const game = searchParams.get('query');

    const { loading, data, error, updateUrl } = useFetchSolution(`https://api.rawg.io/api/games?key=d34c47c3b549472591cc824202824e57&search=${game}`)

    return (
        <div className="w-100 min-vh-100 sfondo">
            <h1 className="text-center pb-3 mt-5 pt-4 c-lblue">Risultati per {game}</h1>
            {loading &&
                <div className="d-flex justify-content-center py-5">
                    <div className="spinner-border spinner" role="status">
                        <span className="visually-hidden">Caricamento...</span>
                    </div>
                </div>
            }
            <div className="container-fluid">
                <div className="row justify-content-evenly gap-3 pb-5">
                    {error && <h1 className="text-center text-danger mb-pers">{error}</h1>}
                    {data && data.results.map((game) => (
                        // <CardGame key={game.id} game={game} isFavorite={isFavorite} toggleFavorite={toggleFavorite}/>
                        <CardGame key={game.id} game={game} />
                    ))}
                </div>
            </div>
        </div>
    )
}