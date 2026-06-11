import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import PendingVerification from './pages/PendingVerification';
import Profile from './pages/Profile';
import PublicProfile from './pages/PublicProfile';
import DocumentUpload from './pages/DocumentUpload';
import AddResource from './pages/AddResource';
import MyResources from './pages/MyResources';
import AddWishlist from './pages/AddWishlist';
import MyWishlist from './pages/MyWishlist';
import BrowseResources from './pages/BrowseResources';
import BrowseNGOs from './pages/BrowseNGOs';
import SmartMatch from './pages/SmartMatch';
import ResourceDetail from './pages/ResourceDetail';
import ExchangeRequests from './pages/ExchangeRequests';
import Messages from './pages/Messages';
import Chat from './pages/Chat';
import Broadcast from './pages/Broadcast';
import LeaveReview from './pages/LeaveReview';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/pending-verification" element={<PendingVerification />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/profile/:id" element={<PublicProfile />} />
        <Route path="/documents" element={<ProtectedRoute><DocumentUpload /></ProtectedRoute>} />
        <Route path="/add-resource" element={<ProtectedRoute><AddResource /></ProtectedRoute>} />
        <Route path="/my-resources" element={<ProtectedRoute><MyResources /></ProtectedRoute>} />
        <Route path="/add-wishlist" element={<ProtectedRoute><AddWishlist /></ProtectedRoute>} />
        <Route path="/my-wishlist" element={<ProtectedRoute><MyWishlist /></ProtectedRoute>} />
        <Route path="/browse-resources" element={<BrowseResources />} />
        <Route path="/browse-ngos" element={<BrowseNGOs />} />
        <Route path="/smart-match" element={<ProtectedRoute><SmartMatch /></ProtectedRoute>} />
        <Route path="/resource/:id" element={<ResourceDetail />} />
        <Route path="/exchange-requests" element={<ProtectedRoute><ExchangeRequests /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
        <Route path="/chat/:id" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/broadcast" element={<ProtectedRoute><Broadcast /></ProtectedRoute>} />
        <Route path="/review/:exchangeRequestId" element={<ProtectedRoute><LeaveReview /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        {/* More routes will be added in subsequent phases */}
      </Routes>
    </Router>
  );
}