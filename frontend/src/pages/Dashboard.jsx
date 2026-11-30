import { useSelector } from 'react-redux';

export default function Dashboard() {
  const { user, kycDetails } = useSelector((state) => state.auth);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
        KYC Verified
      </div>
      <h1 className="text-2xl font-bold">
        Welcome, {user?.name || user?.email}
      </h1>
      <p className="text-sm text-slate-600">
        Your identity verification is complete. The KYC form is now locked and hidden for your account.
      </p>

      {kycDetails && (
        <div className="pt-4 border-t border-slate-200 text-sm text-slate-700 space-y-1">
          <p><strong>Verified Name:</strong> {kycDetails.firstName} {kycDetails.lastName}</p>
          <p><strong>Document:</strong> {kycDetails.documentName}</p>
        </div>
      )}
    </div>
  );
}