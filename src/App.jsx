import { Routes, Route } from 'react-router-dom';
import SearchPage from './pages/SearchPage';
import DetailsPage from './pages/DetailsPage';
import Navbar from './components/Navbar';

function Home() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>🚀 SpaceX Explorer</h1>
      <p>Eksploruj misje SpaceX. Wyszukuj, zapisuj ulubione i taguj misje.</p>
      <a href="/search">Przejdź do wyszukiwarki →</a>
    </div>
  );
}

function Collection() {
  return <h1 style={{ padding: '20px' }}>Kolekcja</h1>;
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/item/:id" element={<DetailsPage />} />
        <Route path="/collection" element={<Collection />} />
      </Routes>
    </>
  );
}

export default App;