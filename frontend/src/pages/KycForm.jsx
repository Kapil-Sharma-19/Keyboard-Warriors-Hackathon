import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { completeKyc } from '../store/authSlice';
import LiveCamera from '../components/LiveCamera';

export default function KycForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      livePhoto: '',
    },
  });

  const livePhoto = watch('livePhoto');
  const uploadedDoc = watch('document');

  const handlePhotoCapture = (dataUrl) => {
    setValue('livePhoto', dataUrl, { shouldValidate: true });
  };

  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append('firstName', data.firstName);
    formData.append('lastName', data.lastName);
    formData.append('dob', data.dob);
    formData.append('fatherName', data.fatherName);
    formData.append('address', data.address);
    formData.append('document', data.document[0]);
    formData.append('livePhoto', data.livePhoto);

    dispatch(
      completeKyc({
        firstName: data.firstName,
        lastName: data.lastName,
        dob: data.dob,
        fatherName: data.fatherName,
        address: data.address,
        documentName: data.document[0]?.name,
      })
    );

    navigate('/dashboard');
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
      <h1 className="text-2xl font-bold mb-1">KYC Verification</h1>
      <p className="text-sm text-slate-500 mb-6">
        Complete all required personal details, upload an ID document, and capture a live photo.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">First Name *</label>
            <input
              type="text"
              placeholder="Aarav"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('firstName', { required: 'First name is required' })}
            />
            {errors.firstName && (
              <p className="text-xs text-red-600 mt-1">{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Last Name *</label>
            <input
              type="text"
              placeholder="Sharma"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('lastName', { required: 'Last name is required' })}
            />
            {errors.lastName && (
              <p className="text-xs text-red-600 mt-1">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Date of Birth *</label>
            <input
              type="date"
              max={new Date().toISOString().split('T')[0]}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('dob', { required: 'Date of birth is required' })}
            />
            {errors.dob && (
              <p className="text-xs text-red-600 mt-1">{errors.dob.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Father&apos;s Name *</label>
            <input
              type="text"
              placeholder="Rajesh Sharma"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              {...register('fatherName', { required: "Father's name is required" })}
            />
            {errors.fatherName && (
              <p className="text-xs text-red-600 mt-1">{errors.fatherName.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Full Address *</label>
          <textarea
            rows={3}
            placeholder="House No., Street, City, State, PIN Code"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            {...register('address', {
              required: 'Address is required',
              minLength: { value: 10, message: 'Please enter a complete address' },
            })}
          />
          {errors.address && (
            <p className="text-xs text-red-600 mt-1">{errors.address.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Identity Document (PDF, JPG, PNG — Max 5MB) *
          </label>
          <input
            type="file"
            accept=".pdf,image/jpeg,image/png"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-indigo-50 file:text-indigo-700 file:font-medium hover:file:bg-indigo-100"
            {...register('document', {
              required: 'Identity document is required',
              validate: {
                fileSize: (files) =>
                  !files?.[0] || files[0].size <= 5 * 1024 * 1024 || 'File must be under 5MB',
              },
            })}
          />
          {uploadedDoc?.[0] && (
            <p className="text-xs text-slate-600 mt-1">
              Selected: {uploadedDoc[0].name}
            </p>
          )}
          {errors.document && (
            <p className="text-xs text-red-600 mt-1">{errors.document.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Live Camera Photo *</label>
          <input
            type="hidden"
            {...register('livePhoto', {
              required: 'Please capture a live photo from your camera',
            })}
          />
          <LiveCamera
            value={livePhoto}
            onCapture={handlePhotoCapture}
            error={errors.livePhoto?.message}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition cursor-pointer disabled:opacity-50"
        >
          Submit KYC Application
        </button>
      </form>
    </div>
  );
}