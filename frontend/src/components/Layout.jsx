import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';

export default function Layout() {
  const { isAuthenticated, isKycVerified } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-600 hover:bg-slate-200'
    }`;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <nav className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg text-indigo-600">
          VerifyHub
        </Link>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          {!isAuthenticated && (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <NavLink to="/signup" className={linkClass}>Signup</NavLink>
            </>
          )}

          {isAuthenticated && !isKycVerified && (
            <NavLink to="/kyc" className={linkClass}>KYC</NavLink>
          )}

          {isAuthenticated && (
            <>
              <NavLink to="/profile" className={linkClass}>Profile</NavLink>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
      <main className="max-w-3xl mx-auto px-4 py-10">
        <Outlet />
      </main>
    </div>
  );
}