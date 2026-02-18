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
    { brand: 'Nike',   offer: '20% OFF',    Icon: MdShoppingBag },
    { brand: 'Adidas', offer: 'B2G1 FREE',  Icon: MdSportsSoccer },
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
        <div className="earn-cards">
          <div className="earn-card glass-panel" style={{ position: 'relative' }}>
            <button
              className="ticket-info-btn"
              onClick={() => setShowTicketInfo(true)}
              aria-label="How to earn Golden Tickets"
            >
              <MdInfo size={16} />
            </button>
            <div className="earn-card-icon"><MdConfirmationNumber size={32} /></div>
            <div className="earn-card-value">+1</div>
            <div className="caption">Total: 3 Golden Tickets</div>
          </div>

          <div className="earn-card glass-panel">
            <div className="earn-card-label caption">FSP SCORE</div>
            <div className="earn-card-value" style={{ fontSize: '40px' }}>88</div>
            <a href="#" className="text-accent" style={{ fontSize: '12px' }}>
              Increase Score →
            </a>
          </div>
        </div>

        <div className="action-grid">
          <div className="action-card glass-panel">
            <div className="action-icon"><MdDocumentScanner size={32} /></div>
            <div className="utility">Scan Receipt</div>
          </div>
          <div className="action-card glass-panel">
            <div className="action-icon"><MdPhotoCamera size={32} /></div>
            <div className="utility">Show Your Gear</div>
          </div>
        </div>

        <div className="earn-section">
          <div className="section-title-small display-text">SPECIAL DEALS</div>
          <div className="deals-carousel hide-scrollbar">
            {deals.map((deal, idx) => (
              <div key={idx} className="deal-card-horizontal glass-panel">
                <div className="deal-icon-large"><deal.Icon size={32} /></div>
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
                <MdConfirmationNumber size={22} style={{ color: 'var(--color-accent)' }} />
                <span className="display-text" style={{ fontSize: '14px', letterSpacing: '2px' }}>HOW TO EARN TICKETS</span>
              </div>
              <button className="ticket-modal-close" onClick={() => setShowTicketInfo(false)}>
                <MdClose size={20} />
              </button>
            </div>
            <div className="ticket-rules-list">
              {TICKET_RULES.map((rule, i) => (
                <div key={i} className="ticket-rule-row">
                  <MdCheckCircle size={18} style={{ color: 'var(--color-accent)', flexShrink: 0, marginTop: '2px' }} />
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
