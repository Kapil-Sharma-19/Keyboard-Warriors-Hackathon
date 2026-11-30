import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

// Visible ONLY when logged out (Login & Signup)
export function PublicRoute() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

// Visible to ANY logged-in user (Profile)
export function ProtectedRoute() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

// Visible ONLY if logged in AND KYC is NOT verified
export function KycRoute() {
  const { isAuthenticated, isKycVerified } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isKycVerified) {
    return <Navigate to="/profile" replace />;
  }

  return <Outlet />;
}