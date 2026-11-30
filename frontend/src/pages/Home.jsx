import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function Home() {
  const { user, isAuthenticated, isKycVerified } = useSelector((state) => state.auth);

  return (
    <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-slate-200 text-center space-y-6">
      <div className="space-y-2">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
          Identity &amp; Verification Portal
        </span>
        <h1 className="text-3xl font-bold text-slate-900">
          {isAuthenticated
            ? `Welcome back, ${user?.name || user?.email}`
            : 'Welcome to VerifyHub'}
        </h1>
        <p className="text-slate-600 max-w-lg mx-auto text-sm">
          {!isAuthenticated &&
            'Sign in or create a new account to complete your identity verification and manage your profile.'}
          {isAuthenticated &&
            !isKycVerified &&
            'Your account is active, but KYC verification is still pending. Complete your KYC or review your profile below.'}
          {isAuthenticated &&
            isKycVerified &&
            'Your identity is verified. You have full access to your profile and account details.'}
        </p>
      </div>

      {/* Action Buttons Based on User State */}
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        {!isAuthenticated && (
          <>
            <Link
              to="/login"
              className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-6 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-800 font-medium text-sm transition"
            >
              Sign Up
            </Link>
          </>
        )}

        {isAuthenticated && !isKycVerified && (
          <>
            <Link
              to="/kyc"
              className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition"
            >
              Complete KYC Verification
            </Link>
            <Link
              to="/profile"
              className="px-6 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-800 font-medium text-sm transition"
            >
              Go to Profile
            </Link>
          </>
        )}

        {isAuthenticated && isKycVerified && (
          <Link
            to="/profile"
            className="px-6 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition"
          >
            Go to Profile
          </Link>
        )}
      </div>
    </div>
  );
}