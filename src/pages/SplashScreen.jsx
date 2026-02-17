import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import FspLogo from '../components/ui/FspLogo';
import './SplashScreen.css';

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <div className="splash-screen">
      <div className="splash-slash"></div>

      <div className="splash-content">
        <FspLogo height={56} className="splash-logo-svg" />
      </div>

      <div className="splash-cta">
        <Button onClick={() => navigate('/login')}>
          LOGIN / SIGNUP
        </Button>
      </div>
    </div>
  );
}
