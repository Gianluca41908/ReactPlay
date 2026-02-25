import Card from 'react-bootstrap/Card';
import LazyLoadGameImage from './LazyLoadGameImage';
import { Link } from 'react-router';
import { use } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';

export default function CardGame({ game }) {
    const { user } = useAuth();
    const { favorites, toggleFavorite } = useFavorites();
    
    const genres = game.genres.map((genre) => genre.name).join(', ');

    const isFavorite = favorites?.includes(game.id);

    const handleToggle = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(game.id);
    };


    return (
        <Card key={game.id} className="bg-dark text-white col-10 col-md-3 p-0 game-card card-custom" style={{ height: '250px' }}>
            <Link className='text-light h-100' to={`/games/${game.slug}/${game.id}`} >
                <div className='h-100'>
                    <LazyLoadGameImage image={game.background_image} />
                </div>
                {/* <Card.Img src={game.background_image} alt="Card image" className='h-100' loading='lazy' /> */}
                <Card.ImgOverlay className='c-textcard'>
                    <Card.Title>{game.name} {isFavorite ? <i onClick={handleToggle} className="bi bi-star-fill ms-2" /> : <i onClick={handleToggle} className="bi bi-star ms-2" />} </Card.Title>
                    {/* <Card.Title>{game.name}</Card.Title> */}
                    <Card.Text>
                        <small>{genres}</small>
                        <span className='d-block'>{game.released}</span>
                    </Card.Text>
                </Card.ImgOverlay>
            </Link>
        </Card>
    )
}