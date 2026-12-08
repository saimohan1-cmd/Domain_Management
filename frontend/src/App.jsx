import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DomainsPage from './pages/DomainsPage.jsx';
import DomainStudentsPage from './pages/DomainStudentsPage.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/domains" element={<ProtectedRoute><DomainsPage /></ProtectedRoute>} />
          <Route
            path="/domains/:id/students"
            element={<ProtectedRoute adminOnly><DomainStudentsPage /></ProtectedRoute>}
          />
          <Route path="*" element={<Navigate to="/domains" replace />} />
        </Routes>
      </main>
    </>
  );
}
