import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/layout/AppHeader';
import NavBar from '../components/layout/NavBar';
import Button from '../components/ui/Button';
import SectionHeader from '../components/ui/SectionHeader';
import './HomeScreen.css';

const CHALLENGES = [
  {
    id: 1,
    label: 'Daily Global Challenge',
    title: 'CROSSBAR',
    accent: 'CHALLENGE',
    tag: 'Ends in 2h 15m',
    entry: '50 SP',
    prize: '$500 POOL',
  },
  {
    id: 2,
    label: 'Weekly Showdown',
    title: 'HALF COURT',
    accent: 'SHOT',
    tag: 'Ends in 3d 8h',
    entry: '100 SP',
    prize: '$2,000 POOL',
  },
  {
    id: 3,
    label: 'Flash Challenge',
    title: 'FREE THROW',
    accent: 'STREAK',
    tag: 'Ends in 45m',
    entry: '25 SP',
    prize: '$250 POOL',
  },
];

const HIGHLIGHTS = [
  {
    id: 1,
    creator: '@josh_lax',
    title: 'CROSSBAR HIT',
    sport: 'Lacrosse',
    views: '24.5K',
    gradient: 'linear-gradient(160deg, #1e3a5f, #0a1828)',
  },
  {
    id: 2,
    creator: '@sarahfit',
    title: '3-POINTER DRILL',
    sport: 'Basketball',
    views: '18.2K',
    gradient: 'linear-gradient(160deg, #3a1e3a, #1a0a1a)',
  },
  {
    id: 3,
    creator: '@dunk_king',
    title: 'PENALTY KICK',
    sport: 'Soccer',
    views: '42.1K',
    gradient: 'linear-gradient(160deg, #1e3a1e, #0a1a0a)',
  },
  {
    id: 4,
    creator: '@team_usa',
    title: 'SPEED DRILL',
    sport: 'Track',
    views: '9.8K',
    gradient: 'linear-gradient(160deg, #3a3a1e, #1a1a0a)',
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
    { id: 1, label: 'LIVE NOW', isLive: true },
    { id: 2, label: '@josh_lax' },
    { id: 3, label: '@sarahfit' },
    { id: 4, label: '@team_usa' },
    { id: 5, label: '@dunk_king' },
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
                <div className="story-img"></div>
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
                <div className="hero-bg"></div>
                <div className="hero-slash"></div>
                <div className="live-tag">{ch.tag}</div>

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
                  <Button>
                    PROVE IT <span style={{ fontSize: '12px', verticalAlign: 'middle' }}>▶</span>
                  </Button>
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
              <div className="avatar"></div>
              <div className="avatar"></div>
            </div>
            <div>
              <div className="utility" style={{ fontSize: '12px' }}>Mike vs. Dave</div>
              <div className="caption text-accent">100M SPRINT • $20 WAGER</div>
            </div>
          </div>
          <button className="wager-btn">WATCH</button>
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
              <div className="highlight-thumb" style={{ background: hl.gradient }}>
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
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                  </svg>
                  <span>{hl.views}</span>
                </div>
                <div className="highlight-creator">{hl.creator}</div>
                <div className="highlight-title">{hl.title}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Deals */}
        <SectionHeader title="BRAND DEALS" accentColor="red" onAction={() => navigate('/earn')} />
        <div className="scroll-row hide-scrollbar">
          <div className="deal-card glass-panel" onClick={() => navigate('/earn')}>
            <div className="deal-icon"></div>
            <div>
              <div className="caption text-accent">UNLOCK WITH 5 GOLDEN TICKETS</div>
              <div className="utility" style={{ fontSize: '16px', marginTop: '4px' }}>
                20% OFF GAIT LACROSSE
              </div>
            </div>
          </div>
        </div>
      </div>

      <NavBar />
    </div>
  );
}
