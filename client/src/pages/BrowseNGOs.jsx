import { useState, useEffect } from 'react';

const BrowseNGOs = () => {
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    city: '',
    state: '',
  });

  useEffect(() => {
    fetchNGOs();
  }, [filters]);

  const fetchNGOs = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/users/verified-ngos');
      const data = await response.json();
      
      let filteredNGOs = data.ngos;
      
      if (filters.category) {
        filteredNGOs = filteredNGOs.filter(ngo => 
          ngo.categories?.includes(filters.category)
        );
      }
      
      if (filters.city) {
        filteredNGOs = filteredNGOs.filter(ngo => 
          ngo.address?.city?.toLowerCase().includes(filters.city.toLowerCase())
        );
      }
      
      if (filters.state) {
        filteredNGOs = filteredNGOs.filter(ngo => 
          ngo.address?.state?.toLowerCase().includes(filters.state.toLowerCase())
        );
      }
      
      setNgos(filteredNGOs);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching NGOs:', error);
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      city: '',
      state: '',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Browse NGOs</h1>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                <option value="education">Education</option>
                <option value="healthcare">Healthcare</option>
                <option value="environment">Environment</option>
                <option value="women_empowerment">Women Empowerment</option>
                <option value="child_welfare">Child Welfare</option>
                <option value="elderly_care">Elderly Care</option>
                <option value="disaster_relief">Disaster Relief</option>
                <option value="animal_welfare">Animal Welfare</option>
                <option value="rural_development">Rural Development</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input
                type="text"
                name="city"
                value={filters.city}
                onChange={handleFilterChange}
                placeholder="Enter city"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <input
                type="text"
                name="state"
                value={filters.state}
                onChange={handleFilterChange}
                placeholder="Enter state"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            onClick={clearFilters}
            className="mt-4 px-4 py-2 text-sm text-blue-600 hover:text-blue-800 transition"
          >
            Clear Filters
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : ngos.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-gray-600">No NGOs found matching your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ngos.map((ngo) => (
              <div key={ngo._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="p-6">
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

                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="bg-blue-50 p-2 rounded text-center">
                      <p className="text-lg font-bold text-blue-600">{ngo.impactMetrics?.beneficiariesServed || 0}</p>
                      <p className="text-xs text-gray-600">Beneficiaries</p>
                    </div>
                    <div className="bg-green-50 p-2 rounded text-center">
                      <p className="text-lg font-bold text-green-600">{ngo.impactMetrics?.projectsCompleted || 0}</p>
                      <p className="text-xs text-gray-600">Projects</p>
                    </div>
                    <div className="bg-purple-50 p-2 rounded text-center">
                      <p className="text-lg font-bold text-purple-600">{ngo.ratings?.average || 0}</p>
                      <p className="text-xs text-gray-600">Rating</p>
                    </div>
                  </div>

                  <a
                    href={`/profile/${ngo._id}`}
                    className="block w-full px-4 py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition"
                  >
                    View Profile
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseNGOs;
