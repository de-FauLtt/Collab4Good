import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [stats, setStats] = useState({
    totalNGOs: 0,
    verifiedNGOs: 0,
    pendingVerifications: 0,
    totalResources: 0,
    totalExchanges: 0,
  });
  const [pendingNGOs, setPendingNGOs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (localStorage.getItem('userRole') !== 'admin') {
      navigate('/login');
      return;
    }
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      // Fetch analytics
      const analyticsRes = await fetch('http://localhost:5000/api/admin/analytics', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const analyticsData = await analyticsRes.json();

      // Fetch pending verifications
      const pendingRes = await fetch('http://localhost:5000/api/admin/pending-verifications', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const pendingData = await pendingRes.json();

      setStats({
        totalNGOs: analyticsData.totalNGOs || 0,
        verifiedNGOs: analyticsData.verifiedNGOs || 0,
        pendingVerifications: analyticsData.pendingVerifications || 0,
        totalResources: analyticsData.totalResources || 0,
        totalExchanges: analyticsData.totalExchanges || 0,
      });

      setPendingNGOs(pendingData.ngos || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching admin data:', error);
      setLoading(false);
    }
  };

  const handleApprove = async (ngoId) => {
    try {
      await fetch(`http://localhost:5000/api/admin/approve/${ngoId}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchAdminData();
    } catch (error) {
      console.error('Error approving NGO:', error);
    }
  };

  const handleReject = async (ngoId) => {
    const reason = prompt('Reason for rejection:');
    if (!reason) return;

    try {
      await fetch(`http://localhost:5000/api/admin/reject/${ngoId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reason }),
      });
      fetchAdminData();
    } catch (error) {
      console.error('Error rejecting NGO:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm">Total NGOs</p>
            <p className="text-3xl font-bold text-gray-800">{stats.totalNGOs}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm">Verified NGOs</p>
            <p className="text-3xl font-bold text-green-600">{stats.verifiedNGOs}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm">Pending Verifications</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.pendingVerifications}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm">Total Resources</p>
            <p className="text-3xl font-bold text-blue-600">{stats.totalResources}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm">Total Exchanges</p>
            <p className="text-3xl font-bold text-purple-600">{stats.totalExchanges}</p>
          </div>
        </div>

        {/* Pending Verifications */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Pending Verifications</h2>
            <button
              onClick={() => navigate('/admin/verifications')}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              View All
            </button>
          </div>
          {pendingNGOs.length === 0 ? (
            <p className="text-gray-600">No pending verifications.</p>
          ) : (
            <div className="space-y-4">
              {pendingNGOs.slice(0, 5).map((ngo) => (
                <div key={ngo._id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{ngo.name}</h3>
                      <p className="text-sm text-gray-600">{ngo.email}</p>
                      <p className="text-sm text-gray-600">{ngo.address?.city}, {ngo.address?.state}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        Categories: {ngo.categories?.join(', ')}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(ngo._id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(ngo._id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/admin/verifications')}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-left"
            >
              <svg className="w-6 h-6 text-blue-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-medium text-gray-800">Manage Verifications</p>
              <p className="text-sm text-gray-600">Approve or reject NGO registrations</p>
            </button>
            <button
              onClick={() => navigate('/broadcast')}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-left"
            >
              <svg className="w-6 h-6 text-purple-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6-6 3 3 0 000 6z" />
              </svg>
              <p className="font-medium text-gray-800">Send Broadcast</p>
              <p className="text-sm text-gray-600">Send announcements to all NGOs</p>
            </button>
            <button
              onClick={() => navigate('/browse-ngos')}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-left"
            >
              <svg className="w-6 h-6 text-green-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="font-medium text-gray-800">Browse NGOs</p>
              <p className="text-sm text-gray-600">View all registered NGOs</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
