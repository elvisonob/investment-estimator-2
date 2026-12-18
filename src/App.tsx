import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import InvestmentCalculator from './pages/InvestmentCalculator';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/calculator" element={<InvestmentCalculator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
