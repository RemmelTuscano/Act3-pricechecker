import { Routes, Route, Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import HomePage from './HomePage';
import PriceChecker from './PriceChecker';
import ApiPractice from './ApiPractice';
import './App.css';

function App() {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/price-checker" element={<PriceChecker />} />
        <Route path="/api-practice" element={<ApiPractice />} />
      </Routes>
    </div>
  );
}

export default App;
