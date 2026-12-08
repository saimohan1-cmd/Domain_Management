import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

/** Redirects anonymous users to /login; with adminOnly, shows a 403 page to non-admins. */
export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <p className="muted">Loading&hellip;</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && !isAdmin) {
    return (
      <div className="card">
        <h2>403 &ndash; Not authorised</h2>
        <p>Only administrators can view this page.</p>
        <Link to="/domains">Back to domains</Link>
      </div>
    );
  }
  return children;
}
