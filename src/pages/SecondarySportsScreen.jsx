import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/ui/Button';
import FspLogo from '../components/ui/FspLogo';
import SportIcon from '../components/ui/SportIcon';
import './PrimarySportScreen.css';

const SPORTS = [
  { id: 'soccer',         name: 'Soccer' },
  { id: 'basketball',     name: 'Basketball' },
  { id: 'cricket',        name: 'Cricket' },
  { id: 'baseball',       name: 'Baseball' },
  { id: 'tennis',         name: 'Tennis' },
  { id: 'football',       name: 'Football' },
  { id: 'swimming',       name: 'Swimming' },
  { id: 'golf',           name: 'Golf' },
  { id: 'squash',         name: 'Squash' },
  { id: 'hockey',         name: 'Hockey' },
  { id: 'volleyball',     name: 'Volleyball' },
  { id: 'boxing',         name: 'Boxing' },
  { id: 'rugby',          name: 'Rugby' },
  { id: 'skiing',         name: 'Skiing' },
  { id: 'snowboard',      name: 'Snowboard' },
  { id: 'surfing',        name: 'Surfing' },
  { id: 'cycling',        name: 'Cycling' },
  { id: 'running',        name: 'Running' },
  { id: 'martial-arts',   name: 'Martial Arts' },
  { id: 'table-tennis',   name: 'Table Tennis' },
  { id: 'badminton',      name: 'Badminton' },
  { id: 'skateboarding',  name: 'Skateboarding' },
  { id: 'wrestling',      name: 'Wrestling' },
  { id: 'yoga',           name: 'Yoga' },
  { id: 'weight-training', name: 'Weight Training' },
  { id: 'other',          name: 'Other' },
];

export default function SecondarySportsScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const primarySport = location.state?.primarySport;

  const [selectedSports, setSelectedSports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const availableSports = SPORTS.filter(sport => sport.id !== primarySport);
  const filteredSports = availableSports.filter(sport =>
    sport.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSportToggle = (sportId) => {
    if (selectedSports.includes(sportId)) {
      setSelectedSports(selectedSports.filter(id => id !== sportId));
    } else if (selectedSports.length < 4) {
      setSelectedSports([...selectedSports, sportId]);
    }
  };

  const handleContinue = () => {
    navigate('/home');
  };

  return (
    <div className="sport-picker-screen">
      <div className="sport-picker-top">
        <div className="sport-picker-top-row">
          <FspLogo height={24} />
          <button className="skip-btn" onClick={() => navigate('/home')}>
            Skip
          </button>
        </div>

        <div className="sport-picker-header">
          <h1 className="sport-picker-title display-text">
            Pick your other sports
          </h1>
          <p className="sport-picker-subtitle">
            Choose up to 4 additional sports you're interested in. You can always change these later.
          </p>
        </div>

        <div className="selection-counter">
          <span className="counter-text">{selectedSports.length}</span>
          <span className="counter-label"> / 4 selected</span>
        </div>

        <div className="sport-search-bar">
          <svg className="search-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search sports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="sport-list">
        {filteredSports.length === 0 && (
          <div className="sport-empty">No sports found for "{searchQuery}"</div>
        )}
        {filteredSports.map((sport) => {
          const isSelected = selectedSports.includes(sport.id);
          const isDisabled = !isSelected && selectedSports.length >= 4;
          return (
            <button
              key={sport.id}
              className={`sport-row ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
              onClick={() => !isDisabled && handleSportToggle(sport.id)}
              disabled={isDisabled}
            >
              <span className="sport-row-icon"><SportIcon id={sport.id} size={22} /></span>
              <span className="sport-row-name">{sport.name}</span>
              {isSelected && (
                <span className="sport-row-check">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="sport-picker-footer">
        <Button onClick={handleContinue}>
          CONTINUE
        </Button>
      </div>
    </div>
  );
}
