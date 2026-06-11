import User from '../models/User.js';

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const {
      name,
      phone,
      address,
      mission,
      description,
      categories,
      website,
      socialMedia,
      location,
    } = req.body;

    const user = await User.findById(req.user.id);

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (address) user.address = address;
    if (mission) user.mission = mission;
    if (description) user.description = description;
    if (categories) user.categories = categories;
    if (website) user.website = website;
    if (socialMedia) user.socialMedia = socialMedia;
    if (location) user.location = location;

    user.updatedAt = Date.now();
    await user.save();

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload profile image
// @route   POST /api/users/profile-image
// @access  Private
export const uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(req.user.id);
    user.profileImage = req.file.path;
    await user.save();

    res.status(200).json({
      success: true,
      profileImage: user.profileImage,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload documents
// @route   POST /api/users/documents
// @access  Private
export const uploadDocuments = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (req.files) {
      if (req.files.registrationCertificate) {
        user.documents.registrationCertificate = req.files.registrationCertificate[0].path;
      }
      if (req.files.certificate80G) {
        user.documents.certificate80G = req.files.certificate80G[0].path;
      }
      if (req.files.certificate12A) {
        user.documents.certificate12A = req.files.certificate12A[0].path;
      }
      if (req.files.panCard) {
        user.documents.panCard = req.files.panCard[0].path;
      }
    }

    await user.save();

    res.status(200).json({
      success: true,
      documents: user.documents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get public NGO profile
// @route   GET /api/users/public/:id
// @access  Public
export const getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password -email -phone -documents');
    
    if (!user) {
      return res.status(404).json({ message: 'NGO not found' });
    }

    if (user.role !== 'ngo') {
      return res.status(400).json({ message: 'Not an NGO profile' });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all verified NGOs
// @route   GET /api/users/verified-ngos
// @access  Public
export const getVerifiedNGOs = async (req, res) => {
  try {
    const ngos = await User.find({
      role: 'ngo',
      isVerified: true,
    }).select('-password -email -phone -documents');

    res.status(200).json({
      success: true,
      count: ngos.length,
      ngos,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
