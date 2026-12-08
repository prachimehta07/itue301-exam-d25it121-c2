import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ParcelCard from '../components/ParcelCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const API = import.meta.env.VITE_API_URL;
const FILTERS = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const fetchParcels = async () => {
      try {
        const res = await fetch(`${API}/parcels/my`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          logout();
          navigate('/');
          return;
        }
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        setParcels(data.data || []);
      } catch {
        setError('Unable to load your parcels. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchParcels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // onCancel receives trackingId (ParcelCard contract); find the parcel to get its _id
  const handleCancel = async (trackingId) => {
    setActionError('');
    const parcel = parcels.find((p) => p.trackingId === trackingId);
    if (!parcel) return;
    try {
      const res = await fetch(`${API}/parcels/${parcel._id}/cancel`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        logout();
        navigate('/');
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Unable to cancel parcel');
      // update only this parcel in state from the response (no re-fetch)
      setParcels((prev) =>
        prev.map((p) => (p._id === data.data._id ? { ...p, ...data.data } : p))
      );
    } catch (err) {
      setActionError(err.message);
    }
  };

  // derived at render time; full array stays in state
  const visibleParcels =
    statusFilter === 'All' ? parcels : parcels.filter((p) => p.status === statusFilter);

  return (
    <div className="container">
      <h2>My Parcels</h2>

      {loading && <p>Loading your parcels...</p>}
      {!loading && error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <label>
            Filter by status:{' '}
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {FILTERS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </label>
          {actionError && <p className="error">{actionError}</p>}

          {visibleParcels.length === 0 ? (
            <p>No parcels found.</p>
          ) : (
            <div className="card-grid" style={{ marginTop: 16 }}>
              {visibleParcels.map((p) => (
                <ParcelCard
                  key={p._id}
                  trackingId={p.trackingId}
                  destinationCity={p.destinationCity}
                  weightKg={p.weightKg}
                  serviceType={p.serviceType}
                  status={p.status}
                  charge={p.charge}
                  onCancel={handleCancel}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
