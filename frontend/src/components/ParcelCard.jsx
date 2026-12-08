const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#f97316',
  'out-for-delivery': '#7c3aed',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

export default function ParcelCard({
  trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel,
}) {
  return (
    <div className="parcel-card">
      <div className="top">
        <span className="tracking">{trackingId}</span>
        <span className="pill" style={{ background: STATUS_COLORS[status] || '#6b7280' }}>
          {status}
        </span>
      </div>
      <p>
        <strong>To:</strong> {destinationCity}
        {serviceType === 'express' && <span className="tag-express">EXPRESS</span>}
      </p>
      <p><strong>Weight:</strong> {weightKg} kg</p>
      <p><strong>Service:</strong> {serviceType}</p>
      <p><strong>Charge:</strong> ₹{charge}</p>
      {status === 'booked' && (
        <div className="actions">
          <button className="danger" onClick={() => onCancel(trackingId)}>Cancel</button>
        </div>
      )}
    </div>
  );
}