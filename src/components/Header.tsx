import React from 'react';
import './Header.css';
import { Sparkles, Plus } from 'lucide-react';

interface HeaderProps {
  onWriteClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onWriteClick }) => {
  return (
    <header className="header">
      <div className="header-logo">
        <Sparkles size={24} className="logo-icon" />
        <h1>VibeFeed</h1>
      </div>
      <button className="write-btn" aria-label="작성하기" onClick={onWriteClick}>
        <Plus size={24} />
      </button>
    </header>
  );
};

export default Header;
