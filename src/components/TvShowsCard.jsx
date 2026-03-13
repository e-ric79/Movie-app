import '../css/MovieCard.css';
import { useTvShowsContext } from '../contexts/TvShowsContexts';

function TvShowsCard({tvShow}){
    const { isFavorite, addToFavorites, removeFromFavorites } = useTvShowsContext();
    const favorite = isFavorite(tvShow.id);

    function onFavouriteClick(e){
        e.preventDefault();
        if(favorite){
            removeFromFavorites(tvShow.id);
        }else{
            addToFavorites(tvShow);
        }
    }
    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${tvShow.poster_path}`} alt={tvShow.title}/>
                <div className="movie-overlay">
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavouriteClick}>
                        {favorite ? "❤️" : "🤍"}
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{tvShow.title}</h3>
                <p>{tvShow.release_date?.split("-")[0]}</p>
            </div>
        </div>
    )
}

export default TvShowsCard;