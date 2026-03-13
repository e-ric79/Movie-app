import './css/App.css'
import Home from './pages/HomePage';
import {Routes, Route} from 'react-router-dom';
import { MovieProvider } from './contexts/MovieContexts';
import { TvShowsProvider } from './contexts/TvShowsContexts'; 
import Favourites from './pages/Favourites';
import NavBar from './components/NavBar';
import TvShows from './pages/TvShows';

function App() {
  return (
    <MovieProvider>
      <TvShowsProvider>
      <div className="app">
        <NavBar />
        <main className='main-content'>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tvshows" element={<TvShows />} />
            <Route path="/favourites" element={<Favourites />} />
          </Routes>
        </main>
      </div>
      </TvShowsProvider>
    </MovieProvider>
  );
}

export default App;
