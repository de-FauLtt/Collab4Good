import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

const ExchangeRequests = () => {
  const { token } = useAuth();
  const [activeTab, setActiveTab] = useState('received');
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, [activeTab]);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const endpoint = activeTab === 'received' ? '/api/exchange/received' : '/api/exchange/sent';
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      
      if (activeTab === 'received') {
        setReceivedRequests(data.requests);
      } else {
        setSentRequests(data.requests);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching requests:', error);
      setLoading(false);
    }
  };

  const handleAccept = async (requestId) => {
    try {
      await fetch(`http://localhost:5000/api/exchange/${requestId}/accept`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchRequests();
    } catch (error) {
      console.error('Error accepting request:', error);
    }
  };

  const handleReject = async (requestId) => {
    const reason = prompt('Reason for rejection (optional):');
    try {
      await fetch(`http://localhost:5000/api/exchange/${requestId}/reject`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reason }),
      });
      fetchRequests();
    } catch (error) {
      console.error('Error rejecting request:', error);
    }
  };

  const handleCounterOffer = async (requestId) => {
    const counterOffer = prompt('Enter your counter offer:');
    if (!counterOffer) return;

    const counterCost = prompt('Enter counter cost (if applicable):');
    try {
      await fetch(`http://localhost:5000/api/exchange/${requestId}/counter`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ counterOffer, counterCost: counterCost ? parseFloat(counterCost) : 0 }),
      });
      fetchRequests();
    } catch (error) {
      console.error('Error making counter offer:', error);
    }
  };

  const handleAcceptCounter = async (requestId) => {
    try {
      await fetch(`http://localhost:5000/api/exchange/${requestId}/accept-counter`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchRequests();
    } catch (error) {
      console.error('Error accepting counter offer:', error);
    }
  };

  const handleCancel = async (requestId) => {
    if (!window.confirm('Are you sure you want to cancel this request?')) return;

    try {
      await fetch(`http://localhost:5000/api/exchange/${requestId}/cancel`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchRequests();
    } catch (error) {
      console.error('Error cancelling request:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'counter_offered': return 'bg-purple-100 text-purple-800';
      case 'agreed': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-indigo-100 text-indigo-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const requests = activeTab === 'received' ? receivedRequests : sentRequests;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Exchange Requests</h1>

          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setActiveTab('received')}
              className={`px-6 py-2 rounded-lg transition ${activeTab === 'received' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            >
              Received Requests
            </button>
            <button
              onClick={() => setActiveTab('sent')}
              className={`px-6 py-2 rounded-lg transition ${activeTab === 'sent' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            >
              Sent Requests
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : requests.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <p className="text-gray-600">No {activeTab === 'received' ? 'received' : 'sent'} requests yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <div key={request._id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{request.resource?.title}</h3>
                      <p className="text-sm text-gray-600">
                        {activeTab === 'received' ? `From: ${request.requester?.name}` : `To: ${request.provider?.name}`}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                      {request.status.replace('_', ' ')}
                    </span>
                  </div>

                  {request.message && (
                    <p className="text-gray-600 mb-4 p-3 bg-gray-50 rounded-lg">
                      <strong>Message:</strong> {request.message}
                    </p>
                  )}

                  {request.counterOffer && (
                    <p className="text-purple-600 mb-4 p-3 bg-purple-50 rounded-lg">
                      <strong>Counter Offer:</strong> {request.counterOffer}
                      {request.counterCost > 0 && ` (Cost: ₹${request.counterCost})`}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">{request.resource?.category}</span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">{request.exchangeType}</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">{request.resource?.quantity} {request.resource?.unit}</span>
                  </div>

                  {activeTab === 'received' && request.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAccept(request._id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleCounterOffer(request._id)}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                      >
                        Counter Offer
                      </button>
                      <button
                        onClick={() => handleReject(request._id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                      >
                        Reject
                      </button>
                    </div>
                  )}

                  {activeTab === 'sent' && request.status === 'counter_offered' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAcceptCounter(request._id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                      >
                        Accept Counter Offer
                      </button>
                      <button
                        onClick={() => handleCancel(request._id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                      >
                        Decline
                      </button>
                    </div>
                  )}

                  {!['completed', 'cancelled', 'rejected'].includes(request.status) && (
                    <button
                      onClick={() => handleCancel(request._id)}
                      className="mt-4 px-4 py-2 text-sm text-red-600 hover:text-red-800 transition"
                    >
                      Cancel Request
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default ExchangeRequests;
