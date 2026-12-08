import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <span className="brand">SwiftParcel</span>
      {!token && <NavLink to="/" end>Login</NavLink>}
      {token && (
        <>
          <NavLink to="/book">Book Parcel</NavLink>
          <NavLink to="/my-parcels">My Parcels</NavLink>
          {role === 'agent' && <NavLink to="/agent">Agent Panel</NavLink>}
          <span className="user">{customer?.name} ({role})</span>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
  );
}