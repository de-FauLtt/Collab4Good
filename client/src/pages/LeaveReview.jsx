import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LeaveReview = () => {
  const { exchangeRequestId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5,
    comment: '',
    communication: 5,
    reliability: 5,
    resourceQuality: 5,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          exchangeRequestId,
          reviewedId: new URLSearchParams(window.location.search).get('reviewedId'),
          rating: formData.rating,
          comment: formData.comment,
          categories: {
            communication: formData.communication,
            reliability: formData.reliability,
            resourceQuality: formData.resourceQuality,
          },
        }),
      });

      if (response.ok) {
        alert('Review submitted successfully!');
        navigate('/exchange-requests');
      } else {
        alert('Failed to submit review');
      }
    } catch (error) {
      alert('Error submitting review');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (value, onChange) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className={`text-2xl ${star <= value ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Leave a Review</h1>
          <p className="text-gray-600 mb-8">Share your experience with this exchange.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Overall Rating *</label>
              {renderStars(formData.rating, (value) => setFormData({ ...formData, rating: value }))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Communication</label>
              {renderStars(formData.communication, (value) => setFormData({ ...formData, communication: value }))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reliability</label>
              {renderStars(formData.reliability, (value) => setFormData({ ...formData, reliability: value }))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Resource Quality</label>
              {renderStars(formData.resourceQuality, (value) => setFormData({ ...formData, resourceQuality: value }))}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Comment *</label>
              <textarea
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Share your experience..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LeaveReview;
