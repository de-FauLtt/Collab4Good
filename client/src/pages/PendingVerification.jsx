import { useAuth } from '../context/AuthContext';

const PendingVerification = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Verification Pending</h2>
        <p className="text-gray-600 mb-6">
          Your NGO account is currently under review. Our team will verify your documents and approve your account within 2-3 business days.
        </p>
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
            <strong>Organization:</strong> {user?.name}
          </p>
          <p className="text-sm text-blue-800">
            <strong>Email:</strong> {user?.email}
          </p>
          <p className="text-sm text-blue-800">
            <strong>Status:</strong> {user?.verificationStatus?.toUpperCase()}
          </p>
        </div>
        <p className="text-sm text-gray-500">
          You will receive an email notification once your account is verified.
        </p>
      </div>
    </div>
  );
};

export default PendingVerification;
