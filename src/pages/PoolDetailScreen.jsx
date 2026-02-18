import { useNavigate, useParams } from 'react-router-dom';
import { MdArrowBack, MdPersonAdd } from 'react-icons/md';
import SportIcon from '../components/ui/SportIcon';
import './PoolDetailScreen.css';

const POOL_DATA = {
  1: {
    name: 'WPS Elite',
    sport: 'soccer',
    memberCount: 42,
    tier1: [
      { initials: 'MJ', color: '#3182CE', name: 'Mike J.' },
      { initials: 'SF', color: '#D69E2E', name: 'Sarah F.' },
      { initials: 'DT', color: '#E53E3E', name: 'Dave T.' },
      { initials: 'JL', color: '#38A169', name: 'Josh L.' },
      { initials: 'TU', color: '#805AD5', name: 'Team USA' },
    ],
    tier2: [
      { initials: 'RK', color: '#C05621', name: 'Ryan K.' },
      { initials: 'AM', color: '#2C7A7B', name: 'Alex M.' },
      { initials: 'KP', color: '#6B46C1', name: 'Kate P.' },
      { initials: 'BW', color: '#2B6CB0', name: 'Ben W.' },
      { initials: 'LH', color: '#276749', name: 'Lisa H.' },
    ],
  },
  2: {
    name: 'Lakers Fan Club',
    sport: 'basketball',
    memberCount: 28,
    tier1: [
      { initials: 'AJ', color: '#6B21A8', name: 'Aaron J.' },
      { initials: 'CM', color: '#1D4ED8', name: 'Chris M.' },
      { initials: 'TW', color: '#B45309', name: 'Tyler W.' },
      { initials: 'NB', color: '#065F46', name: 'Nick B.' },
      { initials: 'PM', color: '#9D174D', name: 'Paul M.' },
    ],
    tier2: [
      { initials: 'EK', color: '#7C3AED', name: 'Eric K.' },
      { initials: 'JD', color: '#DC2626', name: 'Jake D.' },
      { initials: 'SL', color: '#D97706', name: 'Sam L.' },
      { initials: 'MR', color: '#059669', name: 'Matt R.' },
      { initials: 'BT', color: '#2563EB', name: 'Bob T.' },
    ],
  },
  3: {
    name: 'Takeios',
    sport: 'tennis',
    memberCount: 15,
    tier1: [
      { initials: 'KS', color: '#0891B2', name: 'Kelly S.' },
      { initials: 'RM', color: '#7C3AED', name: 'Rob M.' },
      { initials: 'AL', color: '#B45309', name: 'Amy L.' },
      { initials: 'GP', color: '#047857', name: 'Greg P.' },
      { initials: 'HK', color: '#BE185D', name: 'Holly K.' },
    ],
    tier2: [
      { initials: 'OS', color: '#1D4ED8', name: 'Omar S.' },
      { initials: 'FG', color: '#DC2626', name: 'Frank G.' },
      { initials: 'YL', color: '#6B21A8', name: 'Yuki L.' },
      { initials: 'PN', color: '#065F46', name: 'Pete N.' },
      { initials: 'IC', color: '#B45309', name: 'Ian C.' },
    ],
  },
  4: {
    name: 'Sprint Kings',
    sport: 'running',
    memberCount: 67,
    tier1: [
      { initials: 'WJ', color: '#1E40AF', name: 'Will J.' },
      { initials: 'DM', color: '#7C3AED', name: 'Dan M.' },
      { initials: 'CP', color: '#065F46', name: 'Carl P.' },
      { initials: 'SB', color: '#9D174D', name: 'Sara B.' },
      { initials: 'JH', color: '#B45309', name: 'Jim H.' },
    ],
    tier2: [
      { initials: 'NK', color: '#0891B2', name: 'Nina K.' },
      { initials: 'RL', color: '#DC2626', name: 'Ray L.' },
      { initials: 'MS', color: '#047857', name: 'Mary S.' },
      { initials: 'TK', color: '#6D28D9', name: 'Tom K.' },
      { initials: 'BF', color: '#B45309', name: 'Bill F.' },
    ],
  },
};

function MemberAvatar({ initials, color, name }) {
  return (
    <div className="member-avatar-wrap">
      <div
        className="member-circle"
        style={{ backgroundColor: color }}
      >
        {initials}
      </div>
      <span className="member-name">{name}</span>
    </div>
  );
}

function TierSection({ label, members }) {
  return (
    <div className="tier-section glass-panel">
      <div className="tier-label">{label}</div>
      <div className="tier-members">
        {members.map((member, idx) => (
          <MemberAvatar
            key={idx}
            initials={member.initials}
            color={member.color}
            name={member.name}
          />
        ))}
      </div>
    </div>
  );
}

export default function PoolDetailScreen() {
  const navigate = useNavigate();
  const { poolId } = useParams();
  const pool = POOL_DATA[poolId] || POOL_DATA[1];

  return (
    <div className="app-container pool-detail-screen">
      {/* Header */}
      <div className="pool-detail-header">
        <button className="back-btn" onClick={() => navigate('/pools')}>
          <MdArrowBack size={22} />
        </button>
        <div className="pool-name-badge">
          <div className="pool-sport-icon">
            <SportIcon id={pool.sport} size={20} />
          </div>
          <span className="display-text h3">{pool.name}</span>
        </div>
        <button
          className="invite-header-btn"
          onClick={() => {}}
        >
          <MdPersonAdd size={18} />
          <span>Invite</span>
        </button>
      </div>

      {/* Scrollable content */}
      <div className="pool-detail-content">
        {/* Stats bar */}
        <div className="pool-stats-bar glass-panel">
          <div className="stat-item">
            <span className="stat-value display-text">{pool.memberCount}</span>
            <span className="stat-label caption">Members</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value display-text">ACTIVE</span>
            <span className="stat-label caption">Status</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value display-text text-accent">2</span>
            <span className="stat-label caption">Tiers</span>
          </div>
        </div>

        {/* Tier 1 */}
        <TierSection label="TIER 1 MEMBERS" members={pool.tier1} />

        {/* Tier 2 */}
        <TierSection label="TIER 2 MEMBERS" members={pool.tier2} />
      </div>

      {/* Sticky invite footer */}
      <div className="invite-footer">
        <button className="btn btn-primary invite-cta-btn" onClick={() => {}}>
          <MdPersonAdd size={20} />
          INVITE FRIENDS
        </button>
      </div>
    </div>
  );
}
