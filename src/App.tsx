import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import InvestmentCalculator from './pages/InvestmentCalculator';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') !== 'light';
  });

  function handleThemeToggle() {
    setIsDarkMode((prev) => !prev);
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);

    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <BrowserRouter>
      <div className="flex justify-end px-6 pt-4">
        <ThemeToggle isDarkMode={isDarkMode} onToggle={handleThemeToggle} />
      </div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/calculator" element={<InvestmentCalculator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
