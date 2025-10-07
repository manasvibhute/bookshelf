import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiMoon, FiSun } from 'react-icons/fi';

const Navbar = ({ darkMode, toggleDarkMode, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine which secondary page to show
  const isDashboard = location.pathname === '/dashboard';
  const secondaryLabel = isDashboard ? 'Quotes' : 'Books';
  const secondaryTarget = isDashboard ? '/quotes' : '/dashboard';

  return (
    <nav
      className={`w-full px-8 py-2 shadow-md flex items-center justify-between ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'
      }`}
    >
      {/* Left: Website Name */}
      <div className="text-2xl font-bold text-purple-700">BookShelf</div>

      {/* Middle: Home / Secondary */}
      <div className="flex items-center gap-6 font-semibold">
        <button
          onClick={() => navigate('/')}
          className={location.pathname === '/' ? 'underline' : ''}
        >
          Home
        </button>
        <button
          onClick={() => navigate(secondaryTarget)}
          className={location.pathname === secondaryTarget ? 'underline' : ''}
        >
          {secondaryLabel}
        </button>
      </div>

      {/* Right: Dark Mode + Logout */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
        >
          {darkMode ? <FiMoon /> : <FiSun />}
        </button>
        <button
          onClick={() => {
            if (onLogout) onLogout(); // lift logout logic to parent
            navigate('/auth/login');
          }}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition-all"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
