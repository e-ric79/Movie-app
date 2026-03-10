import '../css/Favourites.css';
import { useMovieContext } from '../contexts/MovieContexts';
import MovieCard from '../components/MovieCards';

function Favourite() {
    const { favorites } = useMovieContext();

    return(
        <div className="favorites">
            {favorites && favorites.length > 0 ? (
                <>
                    <h2>Your Favourite Movies</h2>
                    <div className="movies-grid">
                        {favorites.map((movie) => (
                            <MovieCard movie={movie} key={movie.id} />
                        ))}
                    </div>
                </>
            ) : (
                <div className="favorites-empty">
                    <h2>No favourite movies added yet.</h2>
                    <p>Start adding your favourite movies to see them here!</p>
                </div>
            )}
        </div>
    )
}

export default Favourite;