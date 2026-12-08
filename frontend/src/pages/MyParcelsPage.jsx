import { useState } from 'react';
import ParcelCard from '../components/ParcelCard.jsx';

const SAMPLE = [
  { trackingId: 'SP1001', destinationCity: 'Mumbai', weightKg: 2, serviceType: 'express', status: 'booked', charge: 135 },
  { trackingId: 'SP1002', destinationCity: 'Delhi', weightKg: 5, serviceType: 'standard', status: 'in-transit', charge: 150 },
  { trackingId: 'SP1003', destinationCity: 'Pune', weightKg: 1, serviceType: 'standard', status: 'out-for-delivery', charge: 70 },
  { trackingId: 'SP1004', destinationCity: 'Surat', weightKg: 3, serviceType: 'express', status: 'delivered', charge: 165 },
  { trackingId: 'SP1005', destinationCity: 'Jaipur', weightKg: 4, serviceType: 'standard', status: 'cancelled', charge: 130 },
];

export default function MyParcelsPage() {
  const [parcels, setParcels] = useState(SAMPLE);

  const handleCancel = (trackingId) => {
    setParcels((prev) =>
      prev.map((p) => (p.trackingId === trackingId ? { ...p, status: 'cancelled' } : p))
    );
  };

  return (
    <div className="container">
      <h2>My Parcels</h2>
      <div className="card-grid">
        {parcels.map((p) => (
          <ParcelCard key={p.trackingId} {...p} onCancel={handleCancel} />
        ))}
      </div>
    </div>
  );
}