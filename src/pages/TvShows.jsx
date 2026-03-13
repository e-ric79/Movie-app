import TvShowsCard from "../components/TvShowsCard";
import { useState, useEffect } from "react";
import { SearchTvShows, FetchTvShows } from "../services/api";
import "../css/Home.css";

function TvShows() {
  const [searchQuery, setSearchQuery] = useState("");

  const [tvShows, setTvShows] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularTvShows = async () => {
      try {
        const popularTvShows = await FetchTvShows();
        setTvShows(popularTvShows);
      } catch (err) {
        console.log(err);
        setError("Failed to load TV shows...");
      } finally {
        setLoading(false);
      }
    };

    loadPopularTvShows();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;
    setLoading(true);
    try {
      const searchResults = await SearchTvShows(searchQuery);
      setTvShows(searchResults);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search TV shows...");
    } finally {
      setLoading(false);
    }
    
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for TV shows..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {tvShows.map((tvShow) => (
            <TvShowsCard tvShow={tvShow} key={tvShow.id} />
          ))}
        </div>
      )}
    </div>
  );
}
export default TvShows;
