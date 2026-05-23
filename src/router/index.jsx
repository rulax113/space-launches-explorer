import { Routes, Route, Link } from 'react-router-dom';
import SearchPage from '../pages/SearchPage';
import DetailsPage from '../pages/DetailsPage';
import CollectionPage from '../pages/CollectionPage';

function StatCard({ number, label }) {
  return (
    <div style={{
      textAlign: 'center',
      padding: '20px 0',
      flex: '1',
      minWidth: '140px',
    }}>
      <div style={{ fontSize: '28px', fontWeight: '800', color: '#fff', marginBottom: '4px' }}>
        {number}
      </div>
      <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {label}
      </div>
    </div>
  );
}

function FeatureCard({ title, desc, accent }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderTop: `2px solid ${accent}`,
      borderRadius: '12px',
      padding: '24px',
      textAlign: 'left',
      flex: '1',
      minWidth: '220px',
      height: '100%',
    }}>
      <h3 style={{ color: '#f1f5f9', fontSize: '15px', fontWeight: '600', marginBottom: '8px' }}>
        {title}
      </h3>
      <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.7' }}>
        {desc}
      </p>
    </div>
  );
}

function Home() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      background: '#0f172a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 32px',
    }}>
      <div style={{ width: '100%', maxWidth: '900px' }}>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(29,78,216,0.15)',
            border: '1px solid rgba(29,78,216,0.3)',
            borderRadius: '999px',
            padding: '6px 16px',
            fontSize: '12px',
            fontWeight: '600',
            color: '#60a5fa',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}>
            Baza danych SpaceX
          </div>

          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 60px)',
            fontWeight: '800',
            color: '#f8fafc',
            letterSpacing: '-2px',
            lineHeight: '1.1',
            marginBottom: '20px',
          }}>
            SpaceX Explorer
          </h1>

          <p style={{
            fontSize: '17px',
            color: '#64748b',
            lineHeight: '1.75',
            maxWidth: '480px',
            margin: '0 auto 36px',
          }}>
            Kompletna baza wszystkich misji SpaceX. Przeglądaj historię lotów kosmicznych,
            śledź sukcesy i porażki, zapisuj ulubione misje i organizuj je własnymi tagami.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/search" style={{
              padding: '13px 32px',
              background: '#1d4ed8',
              color: '#fff',
              borderRadius: '8px',
              fontWeight: '700',
              fontSize: '15px',
              textDecoration: 'none',
            }}>
              Przeglądaj misje
            </Link>
            <Link to="/collection" style={{
              padding: '13px 32px',
              background: 'rgba(255,255,255,0.05)',
              color: '#94a3b8',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '15px',
              textDecoration: 'none',
            }}>
              Moja kolekcja
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '12px',
          background: 'rgba(255,255,255,0.02)',
          marginBottom: '40px',
          padding: '8px 0',
        }}>
          <StatCard number="Falcon 9" label="główna rakieta" />
          <div style={{ width: '1px', background: 'rgba(255,255,255,0.07)', alignSelf: 'stretch' }} />
          <StatCard number="2006" label="pierwsza misja" />
          <div style={{ width: '1px', background: 'rgba(255,255,255,0.07)', alignSelf: 'stretch' }} />
          <StatCard number="ISS" label="cel wielu misji" />
          <div style={{ width: '1px', background: 'rgba(255,255,255,0.07)', alignSelf: 'stretch' }} />
          <StatCard number="50" label="misji na stronie" />
        </div>

        {/* Features */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'stretch' }}>
          <FeatureCard
            accent="#1d4ed8"
            title="Wyszukiwanie i filtry"
            desc="Znajdź dowolną misję po nazwie. Filtruj wyniki według roku startu i statusu misji."
          />
          <FeatureCard
            accent="#059669"
            title="Tagi i organizacja"
            desc="Dodawaj własne tagi do misji, edytuj je i filtruj listę według wybranych etykiet."
          />
          <FeatureCard
            accent="#7c3aed"
            title="Prywatna kolekcja"
            desc="Zapisuj misje do kolekcji. Dane przechowywane lokalnie — dostępne bez logowania."
          />
        </div>

      </div>
    </div>
  );
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/item/:id" element={<DetailsPage />} />
      <Route path="/collection" element={<CollectionPage />} />
    </Routes>
  );
}