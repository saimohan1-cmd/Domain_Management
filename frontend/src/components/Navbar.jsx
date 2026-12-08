import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link to="/domains" className="brand">Academic ERP <span>/ Student Domains</span></Link>
      {user && (
        <div className="nav-user">
          <div className="who">
            <strong>{user.name}</strong>
            <small>{user.title ? `${user.title}, ` : ''}{user.department} &middot; {user.email}</small>
          </div>
          <span className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}`}>
            {user.role === 'ADMIN' ? 'Admin' : 'Normal User'}
          </span>
          <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </header>
  );
}
