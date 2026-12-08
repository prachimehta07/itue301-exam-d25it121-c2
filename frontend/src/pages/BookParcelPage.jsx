import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { calculateCharge } from '../utils/charge.js';

const API = import.meta.env.VITE_API_URL;

export default function BookParcelPage() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const [error, setError] = useState('');
  const [trackingId, setTrackingId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`${API}/hubs`)
      .then((res) => res.json())
      .then((data) => setHubs(data.data || []))
      .catch(() => setError('Unable to load hubs.'));
  }, []);

  // Derived during render - NOT stored in separate state
  const weight = parseFloat(weightKg);
  const validWeight = !Number.isNaN(weight) && weight >= 0.1 && weight <= 30;
  const estimate = validWeight ? calculateCharge(weight, serviceType) : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setTrackingId('');
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ originHubId, destinationCity, weightKg: weight, serviceType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Booking failed');
      setTrackingId(data.data.trackingId);
      setDestinationCity('');
      setWeightKg('');
      setServiceType('standard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h2>Book a Parcel</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>Origin Hub
          <select value={originHubId} onChange={(e) => setOriginHubId(e.target.value)} required>
            <option value="">-- Select hub --</option>
            {hubs.map((h) => (
              <option key={h._id} value={h._id} disabled={!h.isOperational}>
                {h.name} - {h.city}{!h.isOperational ? ' (not operational)' : ''}
              </option>
            ))}
          </select>
        </label>
        <label>Destination City
          <input value={destinationCity} onChange={(e) => setDestinationCity(e.target.value)} required />
        </label>
        <label>Weight (kg)
          <input type="number" step="0.1" min="0.1" max="30" value={weightKg}
                 onChange={(e) => setWeightKg(e.target.value)} required />
        </label>
        <label>Service Type
          <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </select>
        </label>
        <div className="estimate">Estimated charge: ₹{estimate ?? '___'}</div>
        {error && <p className="error">{error}</p>}
        {trackingId && <p className="success">Parcel booked! Tracking ID: {trackingId}</p>}
        <button type="submit" disabled={submitting || estimate === null || !originHubId}>
          {submitting ? 'Booking...' : 'Book Parcel'}
        </button>
      </form>
    </div>
  );
}