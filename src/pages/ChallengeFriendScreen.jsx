import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdArrowBack, MdAdd, MdCheck } from 'react-icons/md';
import { FaApple } from 'react-icons/fa';
import SportIcon from '../components/ui/SportIcon';
import './ChallengeFriendScreen.css';

const CONTACTS = [
  { id: 1, name: 'Mike Johnson', initials: 'MJ', color: '#3182CE', handle: '@mike_j' },
  { id: 2, name: 'Sarah Fit',    initials: 'SF', color: '#D69E2E', handle: '@sarahfit' },
  { id: 3, name: 'Dave Torres',  initials: 'DT', color: '#E53E3E', handle: '@dave_t' },
  { id: 4, name: 'Josh Lax',     initials: 'JL', color: '#38A169', handle: '@josh_lax' },
  { id: 5, name: 'Team USA',     initials: 'TU', color: '#805AD5', handle: '@team_usa' },
];

const SPORTS = [
  { id: 'running',    label: '100M Sprint' },
  { id: 'basketball', label: 'Dunk Contest' },
  { id: 'tennis',     label: 'Ace Serve' },
  { id: 'soccer',     label: 'Penalty Kick' },
];

export default function ChallengeFriendScreen() {
  const navigate = useNavigate();
  const [selectedContact, setSelectedContact] = useState(null);
  const [amount, setAmount] = useState('');
  const [showContacts, setShowContacts] = useState(false);
  const [selectedSport, setSelectedSport] = useState(SPORTS[0]);
  const [paid, setPaid] = useState(false);

  const handleNumpad = (key) => {
    if (key === 'DEL') {
      setAmount(prev => prev.slice(0, -1));
    } else if (amount.length < 4) {
      if (amount === '' && key === '0') return;
      setAmount(prev => prev + key);
    }
  };

  const handleApplePay = () => {
    setPaid(true);
    setTimeout(() => navigate('/home'), 2000);
  };

  const displayAmount = amount ? `$${parseInt(amount, 10)}` : '$0';
  const isReady = selectedContact && amount && parseInt(amount, 10) > 0;

  return (
    <div className="app-container challenge-screen">

      {/* Header */}
      <div className="challenge-header">
        <button className="challenge-back-btn" onClick={() => navigate(-1)}>
          <MdArrowBack size={22} />
        </button>
        <span className="display-text challenge-title">CHALLENGE FRIEND</span>
        <div style={{ width: 36 }} />
      </div>

      <div className="content-area challenge-content">

        {/* Sport Selector */}
        <div className="challenge-section">
          <div className="ch-section-label">CHALLENGE TYPE</div>
          <div className="sport-pills">
            {SPORTS.map(s => (
              <button
                key={s.id}
                className={`sport-pill ${selectedSport.id === s.id ? 'active' : ''}`}
                onClick={() => setSelectedSport(s)}
              >
                <SportIcon id={s.id} size={15} />
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Contact Selector */}
        <div className="challenge-section">
          <div className="ch-section-label">CHALLENGE</div>

          {showContacts ? (
            <div className="contacts-list">
              {CONTACTS.map(c => (
                <div
                  key={c.id}
                  className="contact-row-item"
                  onClick={() => { setSelectedContact(c); setShowContacts(false); }}
                >
                  <div className="contact-avatar-sm" style={{ background: c.color }}>
                    <span>{c.initials}</span>
                  </div>
                  <div>
                    <div className="utility" style={{ fontSize: '15px' }}>{c.name}</div>
                    <div className="caption" style={{ color: 'var(--color-text-secondary)' }}>{c.handle}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="contact-selector" onClick={() => setShowContacts(true)}>
              {selectedContact ? (
                <div className="contact-avatar-lg" style={{ background: selectedContact.color }}>
                  <span>{selectedContact.initials}</span>
                </div>
              ) : (
                <div className="contact-avatar-lg add-contact-avatar">
                  <MdAdd size={30} />
                </div>
              )}
              <div className="contact-selector-info">
                {selectedContact ? (
                  <>
                    <div className="utility" style={{ fontSize: '17px' }}>{selectedContact.name}</div>
                    <div className="caption" style={{ color: 'var(--color-accent)' }}>{selectedContact.handle}</div>
                  </>
                ) : (
                  <>
                    <div className="utility" style={{ fontSize: '17px' }}>Select Contact</div>
                    <div className="caption" style={{ color: 'var(--color-text-secondary)' }}>Tap to choose a friend</div>
                  </>
                )}
              </div>
              {selectedContact && <div className="change-badge">CHANGE</div>}
            </div>
          )}
        </div>

        {/* Amount Display + Numpad */}
        <div className="challenge-section">
          <div className="ch-section-label">WAGER AMOUNT</div>
          <div className="amount-display-card">
            <div className="amount-value">{displayAmount}</div>
            <div className="caption" style={{ color: 'var(--color-text-secondary)', marginTop: '4px' }}>Enter amount</div>
          </div>

          <div className="numpad">
            {['1','2','3','4','5','6','7','8','9','','0','DEL'].map((key, i) => (
              <button
                key={i}
                className={`numpad-key${key === '' ? ' numpad-empty' : ''}${key === 'DEL' ? ' numpad-del' : ''}`}
                onClick={() => key && handleNumpad(key)}
                disabled={!key}
              >
                {key === 'DEL' ? '⌫' : key}
              </button>
            ))}
          </div>
        </div>

        {/* Message Preview */}
        {isReady && (
          <div className="challenge-section">
            <div className="ch-section-label">MESSAGE PREVIEW</div>
            <div className="message-preview">
              <div className="message-bubble">
                🏆 FSP Challenge! I'm calling you out to a <strong>{selectedSport.label}</strong> for <strong>${parseInt(amount, 10)}</strong>. Think you can beat me? Accept on FSP! 🔥
              </div>
              <div className="caption" style={{ color: 'var(--color-text-secondary)', marginTop: '8px', textAlign: 'right', fontSize: '11px' }}>
                Sends to {selectedContact.name} via SMS
              </div>
            </div>
          </div>
        )}

        <div style={{ height: 140 }} />
      </div>

      {/* Sticky Footer */}
      <div className="challenge-footer">
        {paid ? (
          <div className="challenge-sent-confirm">
            <MdCheck size={24} />
            <span className="utility">Challenge Sent!</span>
          </div>
        ) : (
          <>
            <button
              className={`apple-pay-btn${!isReady ? ' apple-pay-disabled' : ''}`}
              onClick={isReady ? handleApplePay : undefined}
              disabled={!isReady}
            >
              <FaApple size={22} />
              <span>Pay</span>
            </button>
            {!isReady && (
              <div className="caption challenge-hint">
                Select a friend and enter an amount to continue
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
