import { useParams } from "react-router-dom";
import useFetchSolution from "../hooks/useFetchSolution";

export default function GamePage(){
    const { id } = useParams();
    const { data, loading, error, updateUrl } = useFetchSolution(`https://api.rawg.io/api/games/${id}?key=d34c47c3b549472591cc824202824e57`);

    return (
        // <div className="row w-100 justify-content-center align-items-center mt-5">
        //     <div className="card col-12 col-md-8 py-2 my-2 mt-5 card-color">
        //         <img src={data && data.background_image} className="card-img-top w-50 mx-auto" alt="..." />
        //             <div className="card-body text-center">
        //                 <h5 className="card-title">{data && data.name}</h5>
        //                 <p className="card-text truncate-3">{data && data.description_raw}</p>
        //                 <p className="card-text"><small className="text-body-secondary">{data && data.released}</small></p>
        //             </div>
        //     </div>
        // </div>
        <div className="bg-black flex-grow-1 mt-5">
            {error && <h1 className="text-center text-danger mb-pers">{error}</h1>}
            {data && <h1 className="text-light text-center py-3 py-md-5 mt-3 mt-md-0 mb-0 mb-md-3">{data.name}</h1>}
            <div className="container-fluid bg-black">
                {loading &&
                    <div className="d-flex justify-content-center py-5 mt-5">
                        <div className="spinner-border spinner" role="status">
                            <span className="visually-hidden">Caricamento...</span>
                        </div>
                    </div>
                }
                <div className="row justify-content-center bg-black mb-4">
                    <div className="col-12 col-md-6 ps-4">
                        <img className="w-100" src={data && data.background_image} alt="game image" />
                        {/* <div className="">
                            <Chatbox data={data && data} />
                        </div> */}
                    </div>
                    <div className="col-12 col-md-6 px-5 text-light">
                        <p className="d-inline">Release date: {data && data.released}</p> 
                        <p>Rating: {data && data.rating}</p>
                        <p>{data && data.description_raw}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}