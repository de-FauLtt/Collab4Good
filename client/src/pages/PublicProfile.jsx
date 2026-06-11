import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const PublicProfile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/users/public/${id}`);
      const data = await response.json();
      setProfile(data.user);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">NGO Not Found</h2>
          <p className="text-gray-600">The NGO profile you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 h-32"></div>
          
          {/* Profile Image */}
          <div className="relative px-8 pb-8">
            <div className="absolute -top-16 left-8">
              <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
                {profile?.profileImage ? (
                  <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-4xl text-gray-400">{profile?.name?.[0]}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="ml-40 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{profile?.name}</h1>
                  {profile?.isVerified && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 mt-2">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified NGO
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="px-8 pb-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Mission</h3>
                <p className="text-gray-600">{profile?.mission}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">About</h3>
                <p className="text-gray-600">{profile?.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Contact Information</h3>
                  <div className="space-y-2">
                    {profile?.website && (
                      <p className="text-gray-600">
                        <span className="font-medium">Website:</span>{' '}
                        <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          {profile.website}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Location</h3>
                  <div className="space-y-2">
                    {profile?.address?.city && <p className="text-gray-600">{profile.address.city}</p>}
                    {profile?.address?.state && <p className="text-gray-600">{profile.address.state}</p>}
                    {profile?.address?.country && <p className="text-gray-600">{profile.address.country}</p>}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Focus Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {profile?.categories?.map((category) => (
                    <span
                      key={category}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {category.replace('_', ' ')}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Impact</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-blue-600">{profile?.impactMetrics?.beneficiariesServed || 0}</p>
                    <p className="text-sm text-gray-600">Beneficiaries Served</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-green-600">{profile?.impactMetrics?.projectsCompleted || 0}</p>
                    <p className="text-sm text-gray-600">Projects Completed</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-purple-600">{profile?.impactMetrics?.volunteersEngaged || 0}</p>
                    <p className="text-sm text-gray-600">Volunteers Engaged</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Reputation</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="ml-2 text-gray-800 font-medium">{profile?.ratings?.average || 0}</span>
                  </div>
                  <p className="text-gray-600">{profile?.ratings?.count || 0} reviews</p>
                  <p className="text-gray-600">{profile?.exchangesCompleted || 0} exchanges completed</p>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Certifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profile?.documents?.registrationCertificate && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-medium text-gray-800 mb-2">Registration Certificate</p>
                      <a href={profile.documents.registrationCertificate} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                        View Document
                      </a>
                    </div>
                  )}
                  {profile?.documents?.certificate80G && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-medium text-gray-800 mb-2">80G Certificate</p>
                      <a href={profile.documents.certificate80G} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                        View Document
                      </a>
                    </div>
                  )}
                  {profile?.documents?.certificate12A && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-medium text-gray-800 mb-2">12A Certificate</p>
                      <a href={profile.documents.certificate12A} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                        View Document
                      </a>
                    </div>
                  )}
                  {profile?.documents?.panCard && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-medium text-gray-800 mb-2">PAN Card</p>
                      <a href={profile.documents.panCard} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                        View Document
                      </a>
                    </div>
                  )}
                  {!profile?.documents?.registrationCertificate && !profile?.documents?.certificate80G && !profile?.documents?.certificate12A && !profile?.documents?.panCard && (
                    <p className="text-gray-500 text-sm col-span-2">No certifications available</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicProfile;
