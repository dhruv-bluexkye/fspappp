import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdInfo,
  MdSettings,
  MdConfirmationNumber,
  MdPhotoCamera,
  MdDocumentScanner,
  MdFlightTakeoff,
  MdHotel,
  MdDownhillSkiing,
  MdShoppingBag,
  MdClose,
  MdCheckCircle,
} from 'react-icons/md';
import { MdSportsSoccer } from 'react-icons/md';
import NavBar from '../components/layout/NavBar';
import Button from '../components/ui/Button';
import nikeLogo from '../assets/nike.jpg';
import adidasLogo from '../assets/adidas.jpg';
import primeLogo from '../assets/prime.png';
import polymarketLogo from '../assets/polymarket.png';
import './EarnScreen.css';

const TICKET_RULES = [
  { label: 'Win a Challenge', desc: 'Beat a friend in a head-to-head wager challenge', tickets: '+2 tickets' },
  { label: 'Scan a Receipt', desc: 'Upload a sports purchase receipt from any retailer', tickets: '+1 ticket' },
  { label: 'Show Your Gear', desc: 'Post a photo of your sports gear or outfit', tickets: '+1 ticket' },
  { label: 'Invite a Friend', desc: 'Friend joins FSP and completes their first challenge', tickets: '+3 tickets' },
  { label: 'Win a Pool Prize', desc: 'Finish in the top tier of any active pool', tickets: '+5 tickets' },
  { label: 'Daily Login Streak', desc: 'Log in 7 days in a row to claim your streak bonus', tickets: '+2 tickets' },
];

export default function EarnScreen() {
  const navigate = useNavigate();
  const [showTicketInfo, setShowTicketInfo] = useState(false);

  const deals = [
    { brand: 'Nike',        offer: '20% OFF',     logo: nikeLogo },
    { brand: 'Adidas',      offer: 'B2G1 FREE',   logo: adidasLogo },
    { brand: 'Prime',       offer: '15% OFF',     logo: primeLogo },
    { brand: 'Polymarket',  offer: 'BET & WIN',   logo: polymarketLogo },
  ];

  const travel = [
    { name: 'Flight Deals',    Icon: MdFlightTakeoff },
    { name: 'Hotel Packages',  Icon: MdHotel },
    { name: 'Experiences',     Icon: MdDownhillSkiing },
  ];

  return (
    <div className="app-container">
      <div className="earn-header">
        <h1 className="display-text h2">FI Earn</h1>
        <div className="earn-icons">
          <button className="header-icon-btn"><MdInfo size={22} /></button>
          <button className="header-icon-btn"><MdSettings size={22} /></button>
        </div>
      </div>

      <div className="content-area">
        {/* ── Premium Golden Ticket ── */}
        <div className="golden-ticket-wrapper">
          <div className="golden-ticket-glow"></div>
          <div className="golden-ticket" onClick={() => setShowTicketInfo(true)}>
            <div className="golden-ticket-notch golden-ticket-notch-left"></div>
            <div className="golden-ticket-notch golden-ticket-notch-right"></div>
            <div className="golden-ticket-shine"></div>
            <div className="golden-ticket-inner">
              <div className="golden-ticket-left">
                <div className="golden-ticket-stars">★ ★ ★</div>
                <div className="golden-ticket-label">GOLDEN TICKET</div>
                <div className="golden-ticket-divider"></div>
                <div className="golden-ticket-sub">ADMIT ONE • FSP ELITE</div>
              </div>
              <div className="golden-ticket-perforation"></div>
              <div className="golden-ticket-right">
                <div className="golden-ticket-count">3</div>
                <div className="golden-ticket-count-label">TICKETS</div>
                <div className="golden-ticket-new">+1 NEW</div>
              </div>
            </div>
            <div className="golden-ticket-serial">
              <span>№ 000578427</span>
              <span>TAP FOR DETAILS</span>
              <span>№ 000578427</span>
            </div>
          </div>
        </div>

        <div className="earn-cards">
          <div className="earn-card fsp-action-box glass-panel">
            <div className="fsp-score-section">
              <div className="earn-card-label caption" style={{ fontSize: '11px', marginBottom: '4px' }}>FSP SCORE</div>
              <div className="earn-card-value" style={{ fontSize: '32px' }}>88</div>
              <a href="#" className="text-accent" style={{ fontSize: '11px', marginTop: '4px' }}>
                Increase Score →
              </a>
            </div>
            <div className="fsp-actions-section">
              <button className="fsp-action-btn glass-panel" onClick={() => navigate('/play')}>
                <MdDocumentScanner size={24} />
                <span className="utility" style={{ fontSize: '13px' }}>Scan Receipt</span>
              </button>
              <button className="fsp-action-btn glass-panel" onClick={() => navigate('/play')}>
                <MdPhotoCamera size={24} />
                <span className="utility" style={{ fontSize: '13px' }}>Show Your Gear</span>
              </button>
            </div>
          </div>
        </div>

        <div className="earn-section">
          <div className="section-title-small display-text">SPECIAL DEALS</div>
          <div className="deals-carousel hide-scrollbar">
            {deals.map((deal, idx) => (
              <div key={idx} className="deal-card-horizontal glass-panel">
                <div className="deal-logo-container">
                  <img src={deal.logo} alt={deal.brand} className="deal-logo" />
                </div>
                <div>
                  <div className="caption text-accent">{deal.offer}</div>
                  <div className="utility" style={{ fontSize: '16px', marginTop: '4px' }}>
                    {deal.brand}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="earn-section">
          <div className="section-title-small display-text">DISCOUNTED TRAVEL</div>
          <div className="travel-grid">
            {travel.map((item, idx) => (
              <div key={idx} className="travel-card glass-panel">
                <div className="travel-icon"><item.Icon size={28} /></div>
                <div className="utility" style={{ fontSize: '12px' }}>
                  {item.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="earn-footer">
          <Button>More Deals →</Button>
        </div>
      </div>

      <NavBar />

      {/* Golden Ticket Info Modal */}
      {showTicketInfo && (
        <div className="ticket-modal-overlay" onClick={() => setShowTicketInfo(false)}>
          <div className="ticket-modal" onClick={e => e.stopPropagation()}>
            <div className="ticket-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MdConfirmationNumber size={22} style={{ color: '#d4a017' }} />
                <span className="display-text" style={{ fontSize: '14px', letterSpacing: '2px', background: 'linear-gradient(135deg, #f5d060, #d4a017)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>HOW TO EARN TICKETS</span>
              </div>
              <button className="ticket-modal-close" onClick={() => setShowTicketInfo(false)}>
                <MdClose size={20} />
              </button>
            </div>
            <div className="ticket-rules-list">
              {TICKET_RULES.map((rule, i) => (
                <div key={i} className="ticket-rule-row">
                  <MdCheckCircle size={18} style={{ color: '#d4a017', flexShrink: 0, marginTop: '2px' }} />
                  <div className="ticket-rule-info">
                    <div className="utility" style={{ fontSize: '14px' }}>{rule.label}</div>
                    <div className="caption" style={{ color: 'var(--color-text-secondary)', marginTop: '2px' }}>{rule.desc}</div>
                  </div>
                  <div className="ticket-rule-badge">{rule.tickets}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
