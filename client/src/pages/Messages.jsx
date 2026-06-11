import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Messages = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setChats(data.chats);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching chats:', error);
      setLoading(false);
    }
  };

  const handleCreateChat = async (participantId, exchangeRequestId) => {
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ participantId, exchangeRequestId }),
      });

      const data = await response.json();
      navigate(`/chat/${data.chat._id}`);
    } catch (error) {
      console.error('Error creating chat:', error);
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
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Messages</h1>

        {chats.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-gray-600 mb-4">No conversations yet.</p>
            <p className="text-gray-500 text-sm">
              Start an exchange request to begin chatting with other NGOs.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {chats.map((chat) => {
              const otherParticipant = chat.participants.find(p => p._id !== localStorage.getItem('userId'));
              return (
                <div
                  key={chat._id}
                  onClick={() => navigate(`/chat/${chat._id}`)}
                  className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition cursor-pointer"
                >
                  <div className="flex items-center">
                    {otherParticipant?.profileImage ? (
                      <img
                        src={otherParticipant.profileImage}
                        alt={otherParticipant.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-4">
                        <span className="text-gray-500">{otherParticipant?.name?.[0]}</span>
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-gray-800">{otherParticipant?.name}</h3>
                        <span className="text-xs text-gray-500">
                          {new Date(chat.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                      {chat.lastMessage && (
                        <p className="text-gray-600 text-sm truncate">{chat.lastMessage}</p>
                      )}
                      {chat.exchangeRequest && (
                        <p className="text-xs text-blue-600 mt-1">Exchange Request</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
