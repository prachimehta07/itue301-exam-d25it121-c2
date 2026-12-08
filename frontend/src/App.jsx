import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/LoginPage.jsx';
import BookParcelPage from './pages/BookParcelPage.jsx';
import MyParcelsPage from './pages/MyParcelsPage.jsx';

// Lazy-loaded: AgentPanel goes into its own bundle chunk
const AgentPanel = lazy(() => import('./pages/AgentPanel.jsx'));

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
        <Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
        <Route
          path="/agent"
          element={
            <ProtectedRoute requiredRole="agent">
              <Suspense fallback={<div className="container"><p>Loading agent tools...</p></div>}>
                <AgentPanel />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<div className="container"><h2>404 - Page not found</h2></div>} />
      </Routes>
    </>
  );
}
