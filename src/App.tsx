import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/Home/HomePage';
import SearchPage from './pages/Search/SearchPage';
import MusicPage from './pages/Music/MusicPage';
import './styles/main.css';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
      <Route path="/music" element={<MusicPage />} />
      </Routes>
    </Router>
  );
}