import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function BottomNavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Home', icon: 'home', path: '/' },
    { label: 'Menu', icon: 'restaurant_menu', path: '/menu' },
    { label: 'Reserve', icon: 'event_seat', path: '/reserve' },
    { label: 'Contact', icon: 'chat_bubble', path: '/contact' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-3 md:hidden bg-surface-container dark:bg-surface-container rounded-t-lg border-t border-white/10 shadow-lg font-label-caps text-label-caps">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={
              isActive
                ? 'flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 hover:bg-surface-container-highest transition-all focus:outline-none focus:ring-2 focus:ring-primary-container'
                : 'flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-highest transition-all rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-surface-variant'
            }
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            <span className="mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
