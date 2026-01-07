import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import BuilderPage from './pages/BuilderPage';
import FillBookPage from './pages/FillBookPage';
import ViewBookPage from './pages/ViewBookPage';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/create" element={<BuilderPage />} />
          <Route path="/edit/:bookId" element={<BuilderPage />} />
          <Route path="/s/:bookId" element={<FillBookPage />} />
          <Route path="/book/:bookId" element={<ViewBookPage />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
