import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

const DocumentUpload = () => {
  const { token } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState({
    registrationCertificate: null,
    certificate80G: null,
    certificate12A: null,
    panCard: null,
  });

  const handleFileChange = (e, docType) => {
    setFiles({ ...files, [docType]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    setMessage('');

    const formData = new FormData();
    if (files.registrationCertificate) formData.append('registrationCertificate', files.registrationCertificate);
    if (files.certificate80G) formData.append('certificate80G', files.certificate80G);
    if (files.certificate12A) formData.append('certificate12A', files.certificate12A);
    if (files.panCard) formData.append('panCard', files.panCard);

    try {
      const response = await fetch('http://localhost:5000/api/users/documents', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await response.json();
      
      if (response.ok) {
        setMessage('Documents uploaded successfully!');
        setFiles({
          registrationCertificate: null,
          certificate80G: null,
          certificate12A: null,
          panCard: null,
        });
      } else {
        setMessage(data.message || 'Upload failed');
      }
    } catch (error) {
      setMessage('Error uploading documents');
    } finally {
      setUploading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Upload Documents</h1>
            <p className="text-gray-600 mb-8">Please upload your NGO registration documents for verification.</p>

            {message && (
              <div className={`p-4 rounded-lg mb-6 ${message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Registration Certificate *
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange(e, 'registrationCertificate')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                {files.registrationCertificate && (
                  <p className="text-sm text-gray-600 mt-1">{files.registrationCertificate.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  80G Certificate (Tax Exemption)
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange(e, 'certificate80G')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {files.certificate80G && (
                  <p className="text-sm text-gray-600 mt-1">{files.certificate80G.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  12A Certificate
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange(e, 'certificate12A')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {files.certificate12A && (
                  <p className="text-sm text-gray-600 mt-1">{files.certificate12A.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PAN Card
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange(e, 'panCard')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {files.panCard && (
                  <p className="text-sm text-gray-600 mt-1">{files.panCard.name}</p>
                )}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Document Requirements:</h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• All documents must be in PDF, JPG, JPEG, or PNG format</li>
                  <li>• Maximum file size: 10MB per document</li>
                  <li>• Documents must be clear and readable</li>
                  <li>• Registration Certificate is mandatory</li>
                </ul>
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {uploading ? 'Uploading...' : 'Upload Documents'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default DocumentUpload;
