import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdInfo, MdPlayArrow } from 'react-icons/md';
import Button from '../components/ui/Button';
import SportIcon from '../components/ui/SportIcon';
import nikeLogo from '../assets/nike.jpg';
import './PlayScreen.css';

const SPORTS = [
  { id: 'soccer',     bg: '/images/play-soccer-bg.jpg' },
  { id: 'basketball', bg: '/images/play-basketball-bg.jpg' },
  { id: 'tennis',     bg: '/images/play-tennis-bg.jpg' },
  { id: 'baseball',   bg: '/images/play-baseball-bg.jpg' },
  { id: 'football',   bg: '/images/play-football-bg.jpg' },
];

const RULES = [
  "Hit the crossbar from 30 yards out",
  "You have 5 attempts to score",
  "Record your full-body shot including the goal",
  "Video must be continuous - no cuts or edits"
];

export default function PlayScreen() {
  const navigate = useNavigate();
  const [selectedSport, setSelectedSport] = useState(SPORTS[0].id);
  const [showRules, setShowRules] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isScrollerFading, setIsScrollerFading] = useState(false);
  const [isScrollerVisible, setIsScrollerVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(t => t - 1);
        // Simulate score increases
        if (Math.random() > 0.8) {
          setScore(s => s + Math.floor(Math.random() * 10));
        }
      }, 1000);

      return () => clearInterval(timer);
    } else if (isPlaying && timeLeft === 0) {
      navigate('/post-session', { state: { score } });
    }
  }, [isPlaying, timeLeft, navigate, score]);

  const handleSportSelect = (sportId) => {
    setSelectedSport(sportId);
    if (!isPlaying && isScrollerVisible) {
      setIsScrollerFading(true);
      setTimeout(() => {
        setIsScrollerVisible(false);
      }, 250);
    }
  };

  const handleStart = () => {
    if (!selectedSport || isPlaying) return;
    setShowRules(false);
    setScore(0);
    setTimeLeft(60);
    setIsPlaying(true);
  };

  const handleChangeSport = () => {
    if (isPlaying) return;
    setIsScrollerVisible(true);
    setIsScrollerFading(false);
  };

  return (
    <div className="play-screen">
      <div className="play-header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          ← Back
        </button>
        {isPlaying ? (
          <div className="play-score">
            <div className="caption">SCORE</div>
            <div className="display-text h2">{score}</div>
          </div>
        ) : (
          <div className="play-score play-score-empty"></div>
        )}
        <button className="info-btn" onClick={() => setShowRules(true)}>
          <MdInfo size={20} />
        </button>
      </div>

      {isPlaying && (
        <div className="timer-bar">
          <div className="timer-fill" style={{ width: `${(timeLeft / 60) * 100}%` }}></div>
          <div className="timer-text">{timeLeft}s</div>
        </div>
      )}

      <div className="camera-area">
        <div
          className="camera-bg"
          style={{ backgroundImage: `url(${SPORTS.find(s => s.id === selectedSport)?.bg || '/images/play-camera-bg.jpg'})` }}
        ></div>
        <div className="camera-placeholder">
          <div className="camera-rec-dot"></div>
          <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
          </svg>
          <div className="caption" style={{ marginTop: '12px' }}>CAMERA FEED</div>
          <div className="camera-crosshair"></div>
        </div>
        <div className="sponsor-tag caption">
          <img src={nikeLogo} alt="Nike" className="sponsor-thumb" />
        </div>

        {!isPlaying && (
          <div className="play-overlay-controls">
            <div className="sport-selector-inline">
              <div className="caption" style={{ marginBottom: '10px' }}>SELECT SPORT</div>
              {isScrollerVisible ? (
                <div className={`sport-circles ${isScrollerFading ? 'fade-out' : ''}`}>
                  {SPORTS.map((sport) => (
                    <div
                      key={sport.id}
                      className={`sport-circle ${selectedSport === sport.id ? 'selected' : ''}`}
                      onClick={() => handleSportSelect(sport.id)}
                    >
                      <SportIcon id={sport.id} size={26} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="sport-selected-state">
                  <span className="caption">Selected: {selectedSport.replace('-', ' ')}</span>
                  <button className="change-sport-btn" onClick={handleChangeSport}>
                    Change
                  </button>
                </div>
              )}
            </div>

            <div className="play-footer-overlay">
              <Button onClick={handleStart} disabled={!selectedSport}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <MdPlayArrow size={18} /> START
                </span>
              </Button>
            </div>
          </div>
        )}
      </div>

      {showRules && (
        <div className="rules-overlay" onClick={() => setShowRules(false)}>
          <div className="rules-modal glass-panel" onClick={(e) => e.stopPropagation()}>
            <h2 className="display-text h2" style={{ marginBottom: '16px' }}>CHALLENGE RULES</h2>
            <ol className="rules-list">
              {RULES.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ol>
            <Button onClick={() => setShowRules(false)} style={{ marginTop: '24px' }}>
              GOT IT
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
