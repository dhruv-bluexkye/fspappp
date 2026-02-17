import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import FspLogo from '../components/ui/FspLogo';
import './SplashScreen.css';

const BACKDROPS = [
  '/images/onboarding-bg-1.jpg',
  '/images/onboarding-bg-2.jpg',
  '/images/onboarding-bg-3.jpg',
];

export default function SplashScreen() {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % BACKDROPS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="splash-screen">
      {/* Cross-dissolve backdrop */}
      <div className="splash-backdrop">
        {BACKDROPS.map((src, i) => (
          <div
            key={i}
            className={`splash-backdrop-slide ${i === activeSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="splash-backdrop-gradient" />
      </div>

      {/* Center logo + tagline */}
      <div className="splash-content">
        <FspLogo height={64} className="splash-logo-svg" />
        <p className="splash-tagline caption">PROVE IT. WIN IT. EARN IT.</p>
      </div>

      {/* Bottom CTA panel */}
      <div className="splash-cta">
        <Button onClick={() => navigate('/login')}>
          LOGIN / SIGNUP
        </Button>
      </div>
    </div>
  );
}
