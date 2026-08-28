import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const menuLinks = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'Menu', path: '/menu', icon: 'restaurant_menu' },
  { label: 'Reserve', path: '/reserve', icon: 'event_seat' },
  { label: 'Contact', path: '/contact', icon: 'chat_bubble' },
  { label: 'Gallery', path: '/gallery', icon: 'photo_library' },
  { label: 'Our Story', path: '/our-story', icon: 'auto_stories' },
  { label: 'Feedback', path: '/feedback', icon: 'rate_review' },
];

export default function TopAppBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop py-6 bg-surface/80 backdrop-blur-md">
        {/* Menu button — desktop only */}
        <button
          className="hidden md:flex text-on-surface-variant hover:text-primary transition-colors duration-300 items-center justify-center p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
          onClick={() => setMenuOpen(true)}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 300" }}>menu</span>
        </button>

        {/* Invisible spacer on mobile to keep logo centered */}
        <div className="md:hidden w-10"></div>

        <div
          className="font-display-lg text-headline-md text-primary tracking-widest uppercase cursor-pointer"
          onClick={() => navigate('/')}
        >
          Cuisine Wave
        </div>

        <button className="text-on-surface-variant hover:text-primary transition-colors duration-300 flex items-center justify-center p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 300" }}>shopping_bag</span>
        </button>
      </header>

      {/* Sidebar Overlay — desktop only */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex" onClick={() => setMenuOpen(false)}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"></div>

          {/* Sidebar Drawer */}
          <nav
            className="relative z-10 w-[320px] h-full bg-surface-container border-r border-white/10 flex flex-col py-8 px-6 shadow-2xl animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <div className="flex justify-between items-center mb-10">
              <span className="font-display-lg text-headline-sm text-primary tracking-widest uppercase">Cuisine Wave</span>
              <button
                className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full focus:outline-none"
                onClick={() => setMenuOpen(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Nav Links */}
            <ul className="flex flex-col gap-2 flex-grow">
              {menuLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <li key={link.path}>
                    <button
                      onClick={() => { navigate(link.path); setMenuOpen(false); }}
                      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                        isActive
                          ? 'bg-primary-container text-on-primary-container'
                          : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        {link.icon}
                      </span>
                      <span className="font-body-md text-body-md">{link.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Footer of sidebar */}
            <div className="border-t border-white/10 pt-6 mt-6">
              <p className="font-label-caps text-label-caps text-on-surface-variant opacity-60">© 2024 Cuisine Wave</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
