import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/LoginPage.jsx';
import BookParcelPage from './pages/BookParcelPage.jsx';
import MyParcelsPage from './pages/MyParcelsPage.jsx';
import AgentPanel from './pages/AgentPanel.jsx';

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
        <Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
        <Route path="/agent" element={<ProtectedRoute requiredRole="agent"><AgentPanel /></ProtectedRoute>} />
        <Route path="*" element={<div className="container"><h2>404 - Page not found</h2></div>} />
      </Routes>
    </>
  );
}