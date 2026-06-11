import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

const SmartMatch = () => {
  const { token } = useAuth();
  const [suggestions, setSuggestions] = useState({ resources: [], ngos: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/match/suggestions', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setSuggestions(data.suggestions);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setLoading(false);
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

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Smart Matches</h1>
          <p className="text-gray-600 mb-8">Resources and NGOs matched to your wishlist needs.</p>

          {suggestions.resources.length === 0 && suggestions.ngos.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <p className="text-gray-600 mb-4">No matches found yet.</p>
              <p className="text-gray-500 text-sm">Add items to your wishlist to get personalized suggestions.</p>
              <a
                href="/add-wishlist"
                className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Add to Wishlist
              </a>
            </div>
          ) : (
            <>
              {suggestions.resources.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-6">Matching Resources</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {suggestions.resources.map((resource) => (
                      <div key={resource._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                        {resource.photos && resource.photos.length > 0 && (
                          <img
                            src={resource.photos[0]}
                            alt={resource.title}
                            className="w-full h-48 object-cover"
                          />
                        )}
                        <div className="p-6">
                          <h3 className="text-lg font-semibold text-gray-800 mb-2">{resource.title}</h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{resource.description}</p>
                          
                          <div className="flex flex-wrap gap-2 mb-4">
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">{resource.category}</span>
                            <span className={`px-2 py-1 rounded text-xs ${getExchangeTypeColor(resource.exchangeType)}`}>
                              {resource.exchangeType.replace('_', ' ')}
                            </span>
                          </div>

                          <div className="flex items-center mb-4">
                            {resource.ngo?.profileImage ? (
                              <img
                                src={resource.ngo.profileImage}
                                alt={resource.ngo.name}
                                className="w-8 h-8 rounded-full mr-2"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                                <span className="text-xs text-gray-500">{resource.ngo?.name?.[0]}</span>
                              </div>
                            )}
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800">{resource.ngo?.name}</p>
                              <p className="text-xs text-gray-600">{resource.location?.city}</p>
                            </div>
                          </div>

                          <a
                            href={`/resource/${resource._id}`}
                            className="block w-full px-4 py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition"
                          >
                            View Details
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {suggestions.ngos.length > 0 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-6">Matching NGOs</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {suggestions.ngos.map((ngo) => (
                      <div key={ngo._id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
                        <div className="flex items-start mb-4">
                          {ngo.profileImage ? (
                            <img
                              src={ngo.profileImage}
                              alt={ngo.name}
                              className="w-16 h-16 rounded-full mr-4"
                            />
                          ) : (
                            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mr-4">
                              <span className="text-2xl text-gray-400">{ngo.name?.[0]}</span>
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex items-center">
                              <h3 className="text-lg font-semibold text-gray-800">{ngo.name}</h3>
                              {ngo.isVerified && (
                                <svg className="w-5 h-5 text-green-500 ml-2" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{ngo.address?.city}, {ngo.address?.state}</p>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{ngo.mission}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {ngo.categories?.map((category) => (
                            <span
                              key={category}
                              className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                            >
                              {category.replace('_', ' ')}
                            </span>
                          ))}
                        </div>

                        <a
                          href={`/profile/${ngo._id}`}
                          className="block w-full px-4 py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition"
                        >
                          View Profile
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default SmartMatch;
