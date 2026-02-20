import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdPlayArrow } from 'react-icons/md';
import AppHeader from '../components/layout/AppHeader';
import NavBar from '../components/layout/NavBar';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import wpsLogo from '../assets/wps_logo.png';
import lakersLogo from '../assets/la_lakers.jpg';
import mookieLogo from '../assets/mookie-betts.jpg';
import nikeLogo from '../assets/nike.jpg';
import primeLogo from '../assets/prime.png';
import polymarketLogo from '../assets/polymarket.png';
import './HomeScreen.css';

const CHALLENGES = [
  {
    id: 1,
    label: 'WPS Challenge',
    title: 'CROSSBAR',
    accent: 'CHALLENGE',
    tag: 'Ends in 2h 15m',
    entry: '50 SP',
    prize: '$500 POOL',
    image: '/images/hero-crossbar.jpg',
    logo: wpsLogo,
    sponsor: { name: 'Nike', logo: nikeLogo },
  },
  {
    id: 2,
    label: 'LA Lakers Pool',
    title: 'HALFCOURT',
    accent: 'SHOT',
    tag: 'Ends in 3d 8h',
    entry: '100 SP',
    prize: '$2,500 POOL',
    image: '/images/hero-halfcourt.jpg',
    logo: lakersLogo,
    sponsor: { name: 'Prime', logo: primeLogo },
  },
  {
    id: 3,
    label: 'Mookie Betts Challenge',
    title: 'HOME RUN',
    accent: 'DERBY',
    tag: 'Ends in 1d 6h',
    entry: '75 SP',
    prize: '$1,000 POOL',
    image: '/images/hero-basketball.jpg',
    logo: mookieLogo,
    sponsor: { name: 'Polymarket', logo: polymarketLogo },
  },
];

const HIGHLIGHTS = [
  {
    id: 1,
    creator: '@sprint_king',
    title: 'FULL SPRINT',
    sport: 'Track',
    participation: '1.2K',
    image: '/images/reel-sprinters.jpg',
  },
  {
    id: 2,
    creator: '@sarahfit',
    title: 'DUNK DRILL',
    sport: 'Basketball',
    participation: '856',
    image: '/images/reel-basketball.jpg',
  },
  {
    id: 3,
    creator: '@dunk_king',
    title: 'PENALTY KICK',
    sport: 'Soccer',
    participation: '2.4K',
    image: '/images/reel-soccer.jpg',
  },
  {
    id: 4,
    creator: '@team_usa',
    title: 'SPEED DRILL',
    sport: 'Track',
    participation: '432',
    image: '/images/reel-track.jpg',
  },
];

export default function HomeScreen() {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);

  const goToSlide = (idx) => {
    setActiveSlide(idx);
    if (carouselRef.current) {
      const card = carouselRef.current.children[idx];
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  const goPrev = () => goToSlide(Math.max(0, activeSlide - 1));
  const goNext = () => goToSlide(Math.min(CHALLENGES.length - 1, activeSlide + 1));

  const handleCarouselScroll = () => {
    if (!carouselRef.current) return;
    const el = carouselRef.current;
    const scrollLeft = el.scrollLeft;
    const cardWidth = el.children[0]?.offsetWidth || 1;
    const gap = 12;
    const idx = Math.round(scrollLeft / (cardWidth + gap));
    if (idx !== activeSlide && idx >= 0 && idx < CHALLENGES.length) {
      setActiveSlide(idx);
    }
  };

  const stories = [
    { id: 1, label: 'LIVE NOW', isLive: true, initials: 'LV', color: '#E53E3E' },
    { id: 2, label: '@josh_lax', initials: 'JL', color: '#3182CE' },
    { id: 3, label: '@sarahfit', initials: 'SF', color: '#D69E2E' },
    { id: 4, label: '@team_usa', initials: 'TU', color: '#38A169' },
    { id: 5, label: '@dunk_king', initials: 'DK', color: '#805AD5' },
  ];

  return (
    <div className="app-container">
      <AppHeader />

      <div className="content-area">
        {/* Stories Row */}
        <div className="highlights-row hide-scrollbar">
          {/* Create Pool tile */}
          <div className="story-item" onClick={() => navigate('/pools')}>
            <div className="story-ring create-pool">
              <div className="create-pool-inner">
                <svg viewBox="0 0 24 24" fill="currentColor" className="create-pool-icon">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </div>
            </div>
            <span className="story-label utility">Create Pool</span>
          </div>

          {stories.map((story) => (
            <div key={story.id} className="story-item">
              <div className={`story-ring ${story.isLive ? 'live' : ''}`}>
                <div className="story-img" style={{ background: story.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: '#fff', fontSize: '18px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{story.initials}</span>
                </div>
              </div>
              <span className={`story-label ${story.isLive ? 'utility' : ''}`}>
                {story.label}
              </span>
            </div>
          ))}
        </div>

        {/* Hero Carousel */}
        <div className="hero-section">
          <div className="hero-top-row">
            <div className="caption" style={{ color: 'var(--color-accent)' }}>
              {CHALLENGES[activeSlide].label}
            </div>
            <div className="carousel-arrows">
              <button
                className={`arrow-btn ${activeSlide === 0 ? 'disabled' : ''}`}
                onClick={goPrev}
                disabled={activeSlide === 0}
                aria-label="Previous"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                </svg>
              </button>
              <button
                className={`arrow-btn ${activeSlide === CHALLENGES.length - 1 ? 'disabled' : ''}`}
                onClick={goNext}
                disabled={activeSlide === CHALLENGES.length - 1}
                aria-label="Next"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                </svg>
              </button>
            </div>
          </div>

          <div
            className="hero-carousel hide-scrollbar"
            ref={carouselRef}
            onScroll={handleCarouselScroll}
          >
            {CHALLENGES.map((ch) => (
              <div key={ch.id} className="hero-card" onClick={() => navigate('/play')}>
                <div className="hero-bg" style={{ backgroundImage: `url(${ch.image})` }}></div>
                <div className="hero-slash"></div>
                <div className="live-tag">{ch.tag}</div>

                {/* Challenge logo (top-right) */}
                <div className="hero-challenge-logo">
                  <img src={ch.logo} alt={ch.label} />
                </div>

                <div className="hero-content">
                  <div className="display-text hero-title">
                    {ch.title}<br />
                    <span className="text-accent">{ch.accent}</span>
                  </div>
                  <div className="hero-meta utility">
                    <span className="text-red">ENTRY: {ch.entry}</span>
                    <span>•</span>
                    <span>PRIZE: {ch.prize}</span>
                  </div>
                  <div className="hero-bottom-row">
                    <Button>
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        PROVE IT <MdPlayArrow size={18} />
                      </span>
                    </Button>
                    {ch.sponsor && (
                      <div className="hero-sponsor">
                        <img src={ch.sponsor.logo} alt={ch.sponsor.name} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="carousel-dots">
            {CHALLENGES.map((_, idx) => (
              <button
                key={idx}
                className={`dot ${idx === activeSlide ? 'active' : ''}`}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to challenge ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Wager Strip */}
        <div className="wager-strip glass-panel">
          <div className="wager-left">
            <div className="avatar-stack">
              <div className="avatar" style={{ background: '#3182CE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>M</span>
              </div>
              <div className="avatar" style={{ background: '#E53E3E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>D</span>
              </div>
            </div>
            <div>
              <div className="utility" style={{ fontSize: '12px' }}>Mike vs. Dave</div>
              <div className="caption text-accent">100M SPRINT • $20 WAGER</div>
            </div>
          </div>
          <button className="wager-btn">WATCH</button>
        </div>

        {/* Challenge a Friend CTA */}
        <div className="challenge-cta-strip" onClick={() => navigate('/challenge')}>
          <div>
            <div className="caption" style={{ color: 'var(--color-text-secondary)', letterSpacing: '1px' }}>HEAD-TO-HEAD WAGER</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 700, letterSpacing: '2px', marginTop: '2px' }}>
              CHALLENGE A <span style={{ color: 'var(--color-accent)' }}>FRIEND</span>
            </div>
          </div>
          <MdPlayArrow size={26} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
        </div>

        {/* Highlights / Reels */}
        <SectionHeader title="HIGHLIGHTS" onAction={() => navigate('/highlights/0')} />
        <div className="scroll-row hide-scrollbar">
          {HIGHLIGHTS.map((hl, idx) => (
            <div
              key={hl.id}
              className="highlight-card"
              onClick={() => navigate(`/highlights/${idx}`)}
            >
              <div className="highlight-thumb" style={{ backgroundImage: `url(${hl.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="highlight-play-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <div className="highlight-sport-tag">{hl.sport}</div>
              </div>
              <div className="highlight-overlay">
                <div className="highlight-views">
                  <svg className="eye-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <span>{hl.participation}</span>
                </div>
                <div className="highlight-creator">{hl.creator}</div>
                <div className="highlight-title">{hl.title}</div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <NavBar />
    </div>
  );
}
