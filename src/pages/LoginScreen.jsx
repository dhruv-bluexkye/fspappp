import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import InputField from '../components/ui/InputField';
import FspLogo from '../components/ui/FspLogo';
import './LoginScreen.css';

const BACKDROPS = [
  '/images/onboarding-bg-1.jpg',
  '/images/onboarding-bg-2.jpg',
  '/images/onboarding-bg-3.jpg',
];

export default function LoginScreen() {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % BACKDROPS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/onboarding/primary');
  };

  return (
    <div className="login-screen">
      {/* Cross-dissolve backdrop */}
      <div className="login-backdrop">
        {BACKDROPS.map((src, i) => (
          <div
            key={i}
            className={`login-backdrop-slide ${i === activeSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="login-backdrop-gradient" />
      </div>

      {/* Skip button */}
      <button className="skip-btn" onClick={() => navigate('/home')}>
        Skip
      </button>

      {/* Bottom glass panel */}
      <div className="login-panel">
        <div className="login-panel-header">
          <FspLogo height={32} className="login-logo" />
          <p className="login-tagline caption">PROVE IT. WIN IT. EARN IT.</p>
        </div>

        <h1 className="login-title display-text">CREATE ACCOUNT</h1>

        <form onSubmit={handleSubmit} className="login-form">
          <InputField
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange('fullName')}
            required
          />
          <InputField
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange('email')}
            required
          />
          <InputField
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange('password')}
            required
          />
          <InputField
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange('confirmPassword')}
            required
          />

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={formData.agreedToTerms}
              onChange={(e) => setFormData({ ...formData, agreedToTerms: e.target.checked })}
              required
              className="checkbox-input"
            />
            <span className="checkbox-text">
              I agree to <span className="text-accent">Terms of Service</span> &amp; <span className="text-accent">Privacy Policy</span>
            </span>
          </label>

          <Button type="submit" disabled={!formData.agreedToTerms}>
            CONTINUE
          </Button>
        </form>

        {/* Slide dots */}
        <div className="login-dots">
          {BACKDROPS.map((_, i) => (
            <button
              key={i}
              className={`login-dot ${i === activeSlide ? 'active' : ''}`}
              onClick={() => setActiveSlide(i)}
              aria-label={`Image ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
