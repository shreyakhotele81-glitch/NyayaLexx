import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Bookmark, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { getBookmarkedIds } from '../utils/storage';
import { useTheme } from '../context/ThemeContext';

const HERO_ROUTES = new Set(['/', '/about', '/explore', '/subjects', '/team', '/contact']);

const NAV_ITEMS = [
  { label: 'Home',           to: '/' },
  { label: 'About Project',  to: '/about' },
  { label: 'Explore Cases',  to: '/explore' },
  { label: 'Legal Subjects', to: '/subjects' },
  { label: 'Our Team',       to: '/team' },
  { label: 'Contact',        to: '/contact' },
];

const QUICK_SEARCHES = [
  'Article 14',
  'Article 21',
  'Basic Structure',
  'Natural Justice',
  'Section 377',
];

export function BrandLogo({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="32" height="32" stroke="#B89A62" strokeWidth="1.25" />
      <path d="M18 7V27" stroke="#B89A62" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M12 27H24" stroke="#B89A62" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M9 12H27" stroke="#B89A62" strokeWidth="1.3" strokeLinecap="square" />
      <path d="M9 12L6.5 19H11.5L9 12Z" stroke="#B89A62" strokeWidth="1.1" />
      <path d="M27 12L24.5 19H29.5L27 12Z" stroke="#B89A62" strokeWidth="1.1" />
    </svg>
  );
}

export default function Navbar({ onOpenSignup }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkCount, setBookmarkCount] = useState(() => getBookmarkedIds().length);
  const searchInputRef = useRef(null);

  const hasHeroHeader = HERO_ROUTES.has(location.pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const updateCount = () => setBookmarkCount(getBookmarkedIds().length);
    window.addEventListener('ilc:bookmarks-changed', updateCount);
    window.addEventListener('storage', updateCount);
    return () => {
      window.removeEventListener('ilc:bookmarks-changed', updateCount);
      window.removeEventListener('storage', updateCount);
    };
  }, []);

  const handleNavSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
      setSearchQuery('');
    } else {
      navigate('/explore');
    }
  };

  const handleQuickSearch = (term) => {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const isSolid = scrolled || !hasHeroHeader || mobileOpen || searchOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 no-print ${
        isSolid
          ? 'bg-navy/95 backdrop-blur-md border-b border-gold/25 shadow-[0_4px_24px_rgba(0,0,0,0.25)]'
          : 'bg-gradient-to-b from-navy/85 via-navy/50 to-transparent border-b border-white/10'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="editorial-container flex items-center justify-between h-20"
      >
        {/* Left: Brand */}
        <Link
          to="/"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Nyaya Lex Home"
        >
          <BrandLogo className="w-8 h-8 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-sm sm:text-base font-semibold tracking-[0.12em] text-white uppercase leading-tight">
              Nyaya Lex
            </span>
            <span className="text-[10px] tracking-[0.22em] text-gold/90 uppercase hidden sm:block">
              Judicial Legacy Archive
            </span>
          </div>
        </Link>

        {/* Center: Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${
                  isActive ? 'text-gold' : 'text-white/85 hover:text-gold-light'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-gold" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right: Search + Theme toggle + Bookmarks + Sign Up + Mobile menu */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Magnifying Glass Search Button */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Close search bar' : 'Search cases'}
            aria-expanded={searchOpen}
            title="Search Cases"
            className={`p-2 border transition-colors ${
              searchOpen
                ? 'border-gold text-gold bg-gold/15'
                : 'border-white/20 text-white/85 hover:border-gold/70 hover:text-gold'
            }`}
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          {/* Dark / Light mode toggle */}
          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Light mode' : 'Dark mode'}
            className="relative w-14 h-7 rounded-full border border-gold/40 bg-navy/60 hover:border-gold/70 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold shrink-0 overflow-hidden"
          >
            <span
              className={`absolute inset-0 rounded-full transition-all duration-300 ${
                dark ? 'bg-gold/20' : 'bg-white/10'
              }`}
            />
            <span
              className={`absolute top-1 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${
                dark
                  ? 'translate-x-7 bg-gold text-navy'
                  : 'translate-x-1 bg-white/90 text-navy'
              }`}
            >
              {dark
                ? <Sun  className="w-3 h-3" strokeWidth={2.2} />
                : <Moon className="w-3 h-3" strokeWidth={2.2} />
              }
            </span>
          </button>

          {/* Bookmarks */}
          <Link
            to="/bookmarks"
            title="Saved Bookmarks"
            aria-label={`Saved Bookmarks (${bookmarkCount})`}
            className={`relative inline-flex items-center gap-1.5 px-3 py-2 text-xs uppercase tracking-[0.1em] border transition-colors ${
              location.pathname === '/bookmarks'
                ? 'border-gold text-gold bg-gold/10'
                : 'border-white/20 text-white/85 hover:border-gold/70 hover:text-gold'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Saved</span>
            {bookmarkCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-semibold bg-gold text-navy">
                {bookmarkCount}
              </span>
            )}
          </Link>

          {/* Sign Up */}
          <button
            type="button"
            onClick={onOpenSignup}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-gold text-navy font-semibold text-xs uppercase tracking-[0.14em] hover:bg-gold-light transition-colors"
          >
            Sign Up
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 text-white hover:text-gold transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Expandable Search Bar Panel */}
      {searchOpen && (
        <div className="bg-navy-deep/95 border-t border-gold/25 py-5 px-5 sm:px-8">
          <div className="editorial-container">
            <form onSubmit={handleNavSearchSubmit} role="search" className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gold absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cases, constitutional articles (e.g., Article 14), statutes, or principles..."
                  aria-label="Search landmark cases"
                  className="w-full pl-11 pr-4 py-3 bg-navy-light/90 border border-gold/40 text-sm text-white placeholder:text-white/50 focus:border-gold focus:outline-none"
                />
              </div>
              <button type="submit" className="btn-primary px-6 py-3 shrink-0">
                Search
              </button>
            </form>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
                Try:
              </span>
              {QUICK_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleQuickSearch(term)}
                  className="px-2.5 py-1 text-xs border border-white/15 text-white/80 hover:border-gold hover:text-gold transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy border-t border-gold/20 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-3 px-2 text-sm uppercase tracking-[0.14em] border-b border-white/10 transition-colors ${
                    isActive ? 'text-gold font-semibold' : 'text-white/85 hover:text-gold'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/bookmarks"
              className={({ isActive }) =>
                `py-3 px-2 text-sm uppercase tracking-[0.14em] border-b border-white/10 transition-colors flex items-center justify-between ${
                  isActive ? 'text-gold font-semibold' : 'text-white/85 hover:text-gold'
                }`
              }
            >
              <span>Saved Bookmarks</span>
              <span className="text-xs px-2 py-0.5 bg-gold/20 text-gold">{bookmarkCount}</span>
            </NavLink>
          </div>

          {/* Mobile theme toggle row */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs uppercase tracking-[0.14em] text-white/60">
              {dark ? 'Dark Mode' : 'Light Mode'}
            </span>
            <button
              type="button"
              onClick={toggle}
              className="relative w-14 h-7 rounded-full border border-gold/40 bg-navy-light/80 overflow-hidden"
            >
              <span className={`absolute inset-0 rounded-full transition-all duration-300 ${dark ? 'bg-gold/20' : 'bg-white/10'}`} />
              <span className={`absolute top-1 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${dark ? 'translate-x-7 bg-gold text-navy' : 'translate-x-1 bg-white/90 text-navy'}`}>
                {dark ? <Sun className="w-3 h-3" strokeWidth={2.2} /> : <Moon className="w-3 h-3" strokeWidth={2.2} />}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => { setMobileOpen(false); onOpenSignup(); }}
            className="w-full py-3 bg-gold text-navy font-semibold text-xs uppercase tracking-[0.14em] hover:bg-gold-light transition-colors"
          >
            Sign Up — Join the Archive
          </button>
        </div>
      )}
    </header>
  );
}
