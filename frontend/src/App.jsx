import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AuthPage from './pages/Authpage';
import Dashboard from './pages/Dashboard';
import Quotes from './pages/Quotes';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Add user state
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user)); // persist across refresh
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Home darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}
        />
        <Route
          path="/auth/:type"
          element={
            <AuthPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} onLogin={handleLogin} />
          }
        />
        <Route
          path="/dashboard"
          element={
            <Dashboard
              darkMode={darkMode}
              toggleDarkMode={toggleDarkMode}
              currentUser={currentUser} // pass logged-in user
            />
          }
        />
        <Route
          path="/quotes"
          element={<Quotes darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
