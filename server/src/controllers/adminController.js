import User from '../models/User.js';
import { sendNGOApprovedEmail } from '../utils/emailService.js';

// @desc    Get all pending NGO verifications
// @route   GET /api/admin/pending-verifications
// @access  Private/Admin
export const getPendingVerifications = async (req, res) => {
  try {
    const ngos = await User.find({
      role: 'ngo',
      verificationStatus: 'pending',
    }).select('-password');

    res.status(200).json({
      success: true,
      count: ngos.length,
      ngos,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all NGOs
// @route   GET /api/admin/ngos
// @access  Private/Admin
export const getAllNGOs = async (req, res) => {
  try {
    const { status, search } = req.query;
    const query = { role: 'ngo' };

    if (status) {
      query.verificationStatus = status;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const ngos = await User.find(query).select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: ngos.length,
      ngos,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve NGO verification
// @route   PUT /api/admin/approve-ngo/:id
// @access  Private/Admin
export const approveNGO = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'NGO not found' });
    }

    if (user.role !== 'ngo') {
      return res.status(400).json({ message: 'User is not an NGO' });
    }

    user.verificationStatus = 'approved';
    user.isVerified = true;
    user.rejectionReason = undefined;
    await user.save();
// Send approval email
    await sendNGOApprovedEmail(user.email, user.name);

    
    res.status(200).json({
      success: true,
      message: 'NGO approved successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Reject NGO verification
// @route   PUT /api/admin/reject-ngo/:id
// @access  Private/Admin
export const rejectNGO = async (req, res) => {
  try {
    const { reason } = req.body;

    if (!reason) {
      return res.status(400).json({ message: 'Please provide rejection reason' });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'NGO not found' });
    }

    if (user.role !== 'ngo') {
      return res.status(400).json({ message: 'User is not an NGO' });
    }

    user.verificationStatus = 'rejected';
    user.isVerified = false;
    user.rejectionReason = reason;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'NGO rejected successfully',
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get platform analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
export const getAnalytics = async (req, res) => {
  try {
    const totalNGOs = await User.countDocuments({ role: 'ngo' });
    const verifiedNGOs = await User.countDocuments({ role: 'ngo', isVerified: true });
    const pendingNGOs = await User.countDocuments({ role: 'ngo', verificationStatus: 'pending' });
    const rejectedNGOs = await User.countDocuments({ role: 'ngo', verificationStatus: 'rejected' });

    const recentNGOs = await User.find({ role: 'ngo' })
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      analytics: {
        totalNGOs,
        verifiedNGOs,
        pendingNGOs,
        rejectedNGOs,
        verificationRate: totalNGOs > 0 ? ((verifiedNGOs / totalNGOs) * 100).toFixed(2) : 0,
      },
      recentNGOs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get NGO details by ID
// @route   GET /api/admin/ngo/:id
// @access  Private/Admin
export const getNGODetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'NGO not found' });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
