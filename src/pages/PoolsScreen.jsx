import { useNavigate } from 'react-router-dom';
import NavBar from '../components/layout/NavBar';
import Button from '../components/ui/Button';
import SportIcon from '../components/ui/SportIcon';
import './PoolsScreen.css';

export default function PoolsScreen() {
  const navigate = useNavigate();

  const trendingPools = [
    { name: 'LA Lakers',    sport: 'basketball', prize: '$2,500 Pool', members: '2.4K' },
    { name: 'Mookie Betts', sport: 'baseball',   prize: '$1,000 Pool', members: '850' },
    { name: 'Federer Fans', sport: 'tennis',      prize: '$3,200 Pool', members: '1.2K' },
  ];

  const myPools = [
    { label: 'WPS', id: 1 },
    { label: 'LAK', id: 2 },
    { label: 'FED', id: 3 },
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
                <div className="pool-icon-large"><SportIcon id={pool.sport} size={32} /></div>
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
                <div className="utility">{pool.label}</div>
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
