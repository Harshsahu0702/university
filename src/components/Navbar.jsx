import { Menu, Moon, Search, UserRound, X } from 'lucide-react';
import { useState } from 'react';

const navItems = ['About', 'Faculties', 'Programs', 'Campus', 'Research', 'Admissions', 'Contact'];

export default function Navbar({ onSearchClick, onProfileClick, onThemeToggle }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-shell">
      <a className="brand" href="#home" aria-label="Aurora Heights University home">
        <span>AHU</span>
        Aurora Heights
      </a>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
            {item}
            {item === 'Admissions' && (
              <span className="mega-menu">
                Fall Intake Open
                <small>Scholarships, campus tours, and interviews available.</small>
              </span>
            )}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="icon-button" aria-label="Search" onClick={onSearchClick}>
          <Search size={18} />
        </button>
        <button className="icon-button" aria-label="Profile" onClick={onProfileClick}>
          <UserRound size={18} />
        </button>
        <button className="icon-button" aria-label="Dark mode toggle" onClick={onThemeToggle}>
          <Moon size={18} />
        </button>
        <a className="admission-link" href="#contact">Apply Now</a>
        <button className="menu-button" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
