import { useNavigate } from 'react-router-dom';
import NavBar from '../components/layout/NavBar';
import Button from '../components/ui/Button';
import SportIcon from '../components/ui/SportIcon';
import laLakersLogo from '../assets/la_lakers.jpg';
import mookieBettsLogo from '../assets/mookie-betts.jpg';
import wpsLogo from '../assets/wps_logo.png';
import './PoolsScreen.css';

export default function PoolsScreen() {
  const navigate = useNavigate();

  const trendingPools = [
    { name: 'LA Lakers',    sport: 'basketball', prize: '$2,500 Pool', members: '2.4K', logo: laLakersLogo },
    { name: 'Mookie Betts', sport: 'baseball',   prize: '$1,000 Pool', members: '850', logo: mookieBettsLogo },
    { name: 'Federer Fans', sport: 'tennis',      prize: '$3,200 Pool', members: '1.2K', logo: wpsLogo },
  ];

  const myPools = [
    { label: 'WPS', id: 1, logo: wpsLogo },
    { label: 'LAK', id: 2, logo: laLakersLogo },
    { label: 'FED', id: 3, logo: wpsLogo },
  ];

  return (
    <div className="app-container">
      <div className="pools-header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          ←
        </button>
        <h1 className="display-text h2">Pools</h1>
        <div style={{ width: '44px' }}></div>
      </div>

      <div className="content-area">
        <div className="pools-section">
          <div className="section-title-small display-text">TRENDING POOLS</div>
          <div className="trending-pools-list">
            {trendingPools.map((pool, idx) => (
              <div key={idx} className="pool-item glass-panel">
                <div className="pool-icon-large">
                  <img src={pool.logo} alt={pool.name} className="pool-logo" />
                </div>
                <div className="pool-details">
                  <div className="pool-name utility">{pool.name}</div>
                  <div className="caption text-accent">{pool.prize}</div>
                  <div className="caption">{pool.members} Members</div>
                </div>
                <Button variant="secondary" className="btn-small">
                  Join
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="pools-section">
          <div className="section-title-small display-text">MY POOLS</div>
          <div className="my-pools-grid">
            {myPools.map((pool) => (
              <div
                key={pool.id}
                className="my-pool-badge glass-panel"
                onClick={() => navigate(`/pools/${pool.id}`)}
              >
                <img src={pool.logo} alt={pool.label} className="my-pool-logo" />
              </div>
            ))}
            <div className="my-pool-badge glass-panel add-pool">
              <div className="utility">+</div>
            </div>
          </div>
        </div>
      </div>

      <NavBar />
    </div>
  );
}
