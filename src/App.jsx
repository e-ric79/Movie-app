import './css/App.css'
import Home from './pages/HomePage';
import {Routes, Route} from 'react-router-dom';
import { MovieProvider } from './contexts/MovieContexts';
import Favourites from './pages/Favourites';
import NavBar from './components/NavBar';

function App() {
  return (
    <MovieProvider>
      <div className="app">
        <NavBar />
        <main className='main-content'>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favourites" element={<Favourites />} />
          </Routes>
        </main>
      </div>
    </MovieProvider>
  );
}

export default App
