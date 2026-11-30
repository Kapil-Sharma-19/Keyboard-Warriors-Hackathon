import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function Profile() {
  const { user, isKycVerified, kycDetails } = useSelector((state) => state.auth);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold">My Profile</h1>
          <p className="text-sm text-slate-500">Account and verification overview</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isKycVerified
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {isKycVerified ? 'KYC Verified' : 'KYC Pending'}
        </span>
      </div>

      {/* Account Information */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <p className="text-xs text-slate-500 uppercase font-medium">Name</p>
          <p className="font-semibold text-slate-900 mt-1">{user?.name || 'Not provided'}</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <p className="text-xs text-slate-500 uppercase font-medium">Email</p>
          <p className="font-semibold text-slate-900 mt-1">{user?.email || 'Not provided'}</p>
        </div>
        {user?.phone && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500 uppercase font-medium">Phone Number</p>
            <p className="font-semibold text-slate-900 mt-1">{user.phone}</p>
          </div>
        )}
      </div>

      {/* KYC Status Section */}
      {!isKycVerified ? (
        <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold text-amber-900">Complete Your KYC</h2>
            <p className="text-sm text-amber-800">
              Submit your identity document and live photo to verify your account.
            </p>
          </div>
          <Link
            to="/kyc"
            className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition"
          >
            Start KYC
          </Link>
        </div>
      ) : (
        kycDetails && (
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <h2 className="font-semibold text-slate-900">Verified KYC Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
              <p><strong>Full Name:</strong> {kycDetails.firstName} {kycDetails.lastName}</p>
              <p><strong>Date of Birth:</strong> {kycDetails.dob}</p>
              <p><strong>Father&apos;s Name:</strong> {kycDetails.fatherName}</p>
              <p><strong>Document:</strong> {kycDetails.documentName}</p>
              <p className="sm:col-span-2"><strong>Address:</strong> {kycDetails.address}</p>
            </div>
          </div>
        )
      )}
    </div>
  );
}