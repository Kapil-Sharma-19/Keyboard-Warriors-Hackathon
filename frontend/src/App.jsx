import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { PublicRoute, ProtectedRoute, KycRoute } from './components/RouteGuards';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import KycForm from './pages/KycForm';
import Profile from './pages/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Initial landing page accessible to everyone */}
          <Route path="/" element={<Home />} />

          {/* Guests only */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>

          {/* Logged-in users (both KYC pending and KYC verified) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Logged-in users ONLY when KYC is NOT verified */}
          <Route element={<KycRoute />}>
            <Route path="/kyc" element={<KycForm />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
