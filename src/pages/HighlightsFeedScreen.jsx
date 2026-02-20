import { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import nikeLogo from '../assets/nike.jpg';
import adidasLogo from '../assets/adidas.jpg';
import primeLogo from '../assets/prime.png';
import polymarketLogo from '../assets/polymarket.png';
import './HighlightsFeedScreen.css';

const HIGHLIGHTS = [
  {
    id: 1,
    type: 'video',
    creator: '@sprint_king',
    avatar: 'S',
    title: 'FULL SPRINT',
    sport: 'Track',
    participation: '1.2K',
    likes: '3.2K',
    challenge: 'WPS Crossbar Challenge',
    image: '/images/reel-sprinters.jpg',
    description: '40-yard dash in 4.2s. Motion blur doesn\'t lie. Can you beat this?',
  },
  {
    id: 2,
    type: 'ad',
    brand: 'Nike',
    brandLogo: nikeLogo,
    offer: '20% OFF',
    title: 'Nike Running Gear',
    description: 'Unlock exclusive deals with Golden Tickets',
    image: '/images/deal-lacrosse.jpg',
    actionButtons: [
      { label: 'Buy Now', type: 'buy' },
      { label: 'Take Challenge', type: 'challenge' },
    ],
    requiredTickets: 5,
  },
  {
    id: 3,
    type: 'video',
    creator: '@sarahfit',
    avatar: 'S',
    title: 'HALFCOURT SHOT',
    sport: 'Basketball',
    participation: '856',
    likes: '2.8K',
    challenge: 'Lakers Halfcourt Challenge',
    image: '/images/reel-basketball.jpg',
    description: '5 three-pointers in 30 seconds. New personal record!',
  },
  {
    id: 4,
    type: 'video',
    creator: '@dunk_king',
    avatar: 'D',
    title: 'HOME RUN DERBY',
    sport: 'Baseball',
    participation: '2.4K',
    likes: '8.1K',
    challenge: 'Mookie Betts Challenge',
    image: '/images/reel-soccer.jpg',
    description: 'Crushed it out of the park. 5 homers in a row. Step up!',
  },
  {
    id: 5,
    type: 'ad',
    brand: 'Prime',
    brandLogo: primeLogo,
    offer: 'FREE SAMPLE',
    title: 'Prime Hydration',
    description: 'Fuel your challenge with Prime',
    image: '/images/reel-track.jpg',
    actionButtons: [
      { label: 'Claim Now', type: 'buy' },
      { label: 'Take Challenge', type: 'challenge' },
    ],
    requiredTickets: 3,
  },
  {
    id: 6,
    type: 'ad',
    brand: 'Adidas',
    brandLogo: adidasLogo,
    offer: 'B2G1 FREE',
    title: 'Adidas Soccer Collection',
    description: 'Get one free when you buy two items',
    image: '/images/reel-soccer.jpg',
    actionButtons: [
      { label: 'Buy Now', type: 'buy' },
      { label: 'Take Challenge', type: 'challenge' },
    ],
    requiredTickets: 3,
  },
  {
    id: 7,
    type: 'video',
    creator: '@team_usa',
    avatar: 'T',
    title: 'SPEED DRILL',
    sport: 'Track',
    participation: '432',
    likes: '1.4K',
    challenge: 'Sprint Challenge',
    image: '/images/reel-track.jpg',
    description: '40-yard dash in 4.3 seconds. Track season is here.',
  },
];

export default function HighlightsFeedScreen() {
  const navigate = useNavigate();
  const { startIndex } = useParams();
  const feedRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(Number(startIndex) || 0);
  const [liked, setLiked] = useState({});

  const handleScroll = () => {
    if (!feedRef.current) return;
    const el = feedRef.current;
    const scrollTop = el.scrollTop;
    const cardHeight = el.clientHeight;
    const idx = Math.round(scrollTop / cardHeight);
    if (idx !== activeIndex && idx >= 0 && idx < HIGHLIGHTS.length) {
      setActiveIndex(idx);
    }
  };

  const toggleLike = (id) => {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="feed-screen">
      {/* Top bar */}
      <div className="feed-top-bar">
        <button className="feed-back-btn" onClick={() => navigate('/home')}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
        </button>
        <span className="feed-top-title display-text">Highlights</span>
        <div style={{ width: 32 }}></div>
      </div>

      {/* Vertical snap feed */}
      <div className="feed-scroll" ref={feedRef} onScroll={handleScroll}>
        {HIGHLIGHTS.map((item, idx) => {
          if (item.type === 'ad') {
            return (
              <div key={item.id} className="feed-reel feed-ad">
                {/* Ad background */}
                <div className="reel-video" style={{ backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  <div className="ad-overlay"></div>
                </div>

                {/* Ad content */}
                <div className="ad-content">
                  <div className="ad-badge">SPONSORED</div>
                  {item.brandLogo && (
                    <div className="ad-brand-logo">
                      <img src={item.brandLogo} alt={item.brand} />
                    </div>
                  )}
                  <div className="ad-brand">{item.brand}</div>
                  <div className="ad-offer">{item.offer}</div>
                  <div className="ad-title">{item.title}</div>
                  <div className="ad-description">{item.description}</div>
                  {item.requiredTickets && (
                    <div className="ad-tickets-required">
                      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '14px', height: '14px' }}>
                        <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
                      </svg>
                      Unlock with {item.requiredTickets} Golden Tickets
                    </div>
                  )}
                </div>

                {/* Brand action buttons */}
                <div className="ad-actions">
                  {item.actionButtons?.map((btn, btnIdx) => (
                    <button
                      key={btnIdx}
                      className={`ad-action-btn ${btn.type === 'buy' ? 'primary' : 'secondary'}`}
                      onClick={() => {
                        if (btn.type === 'buy') {
                          navigate('/earn');
                        } else {
                          navigate('/play');
                        }
                      }}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          }

          return (
            <div key={item.id} className="feed-reel">
              {/* Video area */}
              <div className="reel-video" style={{ backgroundImage: `url(${item.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="reel-play-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>

              {/* Right-side action buttons */}
              <div className="reel-actions">
                <button
                  className={`reel-action-btn ${liked[item.id] ? 'liked' : ''}`}
                  onClick={() => toggleLike(item.id)}
                >
                  <svg viewBox="0 0 24 24" fill={liked[item.id] ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                  <span>{item.likes}</span>
                </button>

                <button className="reel-action-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <span>{item.participation}</span>
                </button>

                <button className="reel-action-btn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                  </svg>
                  <span>Share</span>
                </button>
              </div>

              {/* Bottom info overlay — glass panel */}
              <div className="reel-info">
                <div className="reel-info-glass">
                  <div className="reel-creator-row">
                    <div className="reel-avatar">{item.avatar}</div>
                    <span className="reel-creator-name">{item.creator}</span>
                    <span className="reel-sport-badge">{item.sport}</span>
                  </div>
                  <p className="reel-description">{item.description}</p>
                  <div className="reel-challenge-label">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="trophy-icon">
                      <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
                    </svg>
                    {item.challenge}
                  </div>
                </div>
              </div>

              {/* Join Challenge CTA */}
              <div className="reel-cta">
                <Button onClick={() => navigate('/play')}>
                  JOIN CHALLENGE
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
