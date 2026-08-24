import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import RestaurantsPage from "./pages/RestaurantsPage";
import OrderPage from "./pages/OrderPage";

const AdminPanel = lazy(() => import("./pages/AdminPanel"));

function App() {
  return (
    <div>
      <Navigation />

      <hr />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/restaurants"
          element={<RestaurantsPage />}
        />

        <Route
          path="/order"
          element={
            <ProtectedRoute>
              <OrderPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <Suspense fallback={<p>Loading Admin Panel...</p>}>
              <AdminPanel />
            </Suspense>
          }
        />
      </Routes>
    </div>
  );
}

export default App;