import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ResourceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestMessage, setRequestMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchResource();
  }, [id]);

  const fetchResource = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/resources/${id}`);
      const data = await response.json();
      setResource(data.resource);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching resource:', error);
      setLoading(false);
    }
  };

  const handleSendRequest = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/exchange/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          resourceId: id,
          message: requestMessage,
          exchangeType: resource.exchangeType,
        }),
      });

      if (response.ok) {
        setShowRequestModal(false);
        setRequestMessage('');
        alert('Request sent successfully!');
        navigate('/exchange-requests');
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to send request');
      }
    } catch (error) {
      alert('Error sending request');
    } finally {
      setSubmitting(false);
    }
  };

  const getConditionColor = (condition) => {
    switch (condition) {
      case 'new': return 'bg-green-100 text-green-800';
      case 'like_new': return 'bg-blue-100 text-blue-800';
      case 'good': return 'bg-yellow-100 text-yellow-800';
      case 'fair': return 'bg-orange-100 text-orange-800';
      case 'needs_repair': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getExchangeTypeColor = (type) => {
    switch (type) {
      case 'donate': return 'bg-green-100 text-green-800';
      case 'borrow': return 'bg-blue-100 text-blue-800';
      case 'swap': return 'bg-purple-100 text-purple-800';
      case 'low_cost': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'low': return 'bg-blue-100 text-blue-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Resource Not Found</h2>
          <button onClick={() => navigate('/browse-resources')} className="text-blue-600 hover:underline">
            Browse Resources
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button
          onClick={() => navigate('/browse-resources')}
          className="mb-6 text-blue-600 hover:text-blue-800 transition"
        >
          ← Back to Resources
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {resource.photos && resource.photos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
              <img
                src={resource.photos[0]}
                alt={resource.title}
                className="w-full h-96 object-cover rounded-xl"
              />
              {resource.photos.length > 1 && (
                <div className="grid grid-cols-2 gap-4">
                  {resource.photos.slice(1, 5).map((photo, index) => (
                    <img
                      key={index}
                      src={photo}
                      alt={`${resource.title} ${index + 2}`}
                      className="w-full h-44 object-cover rounded-xl"
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-bold text-gray-800">{resource.title}</h1>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${getExchangeTypeColor(resource.exchangeType)}`}>
                {resource.exchangeType.replace('_', ' ')}
                {resource.cost > 0 && ` - ₹${resource.cost}`}
              </span>
            </div>

            <p className="text-gray-600 mb-6 text-lg">{resource.description}</p>

            <div className="flex flex-wrap gap-3 mb-6">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getConditionColor(resource.condition)}`}>
                {resource.condition.replace('_', ' ')}
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {resource.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(resource.urgency)}`}>
                {resource.urgency}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                {resource.quantity} {resource.unit}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-2">Location</h3>
                <p className="text-gray-600">
                  {resource.location?.street && `${resource.location.street}, `}
                  {resource.location?.city}, {resource.location?.state}
                  {resource.location?.zipCode && ` - ${resource.location.zipCode}`}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-2">Availability</h3>
                <p className="text-gray-600 capitalize">{resource.availability}</p>
                {resource.expiryDate && (
                  <p className="text-sm text-gray-500 mt-1">
                    Expires: {new Date(resource.expiryDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>

            {resource.requirements && (
              <div className="bg-blue-50 p-4 rounded-xl mb-6">
                <h3 className="font-semibold text-blue-800 mb-2">Requirements</h3>
                <p className="text-blue-700">{resource.requirements}</p>
              </div>
            )}

            {resource.pickupInstructions && (
              <div className="bg-green-50 p-4 rounded-xl mb-6">
                <h3 className="font-semibold text-green-800 mb-2">Pickup Instructions</h3>
                <p className="text-green-700">{resource.pickupInstructions}</p>
              </div>
            )}

            {resource.tags && resource.tags.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {resource.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t pt-6">
              <div className="flex items-center mb-4">
                {resource.ngo?.profileImage ? (
                  <img
                    src={resource.ngo.profileImage}
                    alt={resource.ngo.name}
                    className="w-16 h-16 rounded-full mr-4"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mr-4">
                    <span className="text-2xl text-gray-400">{resource.ngo?.name?.[0]}</span>
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex items-center">
                    <h3 className="text-lg font-semibold text-gray-800">{resource.ngo?.name}</h3>
                    {resource.ngo?.isVerified && (
                      <svg className="w-5 h-5 text-green-500 ml-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <p className="text-gray-600">{resource.ngo?.address?.city}, {resource.ngo?.address?.state}</p>
                  <p className="text-sm text-gray-500">
                    {resource.ngo?.ratings?.average || 0} ★ ({resource.ngo?.ratings?.count || 0} reviews)
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/profile/${resource.ngo?._id}`)}
                  className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
                >
                  View Profile
                </button>
              </div>

              {user && resource.ngo?._id !== user.id && resource.availability === 'available' && (
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  Send Request
                </button>
              )}

              {!user && (
                <button
                  onClick={() => navigate('/login')}
                  className="w-full px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-semibold"
                >
                  Login to Request
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Send Request</h2>
            <p className="text-gray-600 mb-4">
              Send a request to {resource.ngo?.name} for: {resource.title}
            </p>
            <form onSubmit={handleSendRequest}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Add a message to your request..."
                  required
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
                >
                  {submitting ? 'Sending...' : 'Send Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourceDetail;
