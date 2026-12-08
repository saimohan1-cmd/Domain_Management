import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  if (user) return <Navigate to="/domains" replace />;

  const handleSuccess = async (response) => {
    setError('');
    try {
      await login(response.credential);      // Google ID token -> backend -> app JWT
      navigate('/domains');
    } catch (err) {
      setError(err.message);                 // 403 "not registered", 401 invalid token, network error
    }
  };

  return (
    <div className="card login-card">
      <h1>Sign in</h1>
      <p className="muted">Use your registered Google account. Access depends on your role.</p>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="google-btn">
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={() => setError('Google sign-in was cancelled or failed. Please try again.')}
        />
      </div>
    </div>
  );
}
