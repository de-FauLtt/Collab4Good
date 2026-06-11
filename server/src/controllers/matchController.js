import Resource from '../models/Resource.js';
import Wishlist from '../models/Wishlist.js';
import User from '../models/User.js';

// @desc    Get smart match suggestions based on user's wishlist
// @route   GET /api/match/suggestions
// @access  Private
export const getMatchSuggestions = async (req, res) => {
  try {
    const userWishlist = await Wishlist.find({ ngo: req.user.id, status: 'open' });
    
    if (userWishlist.length === 0) {
      return res.status(200).json({
        success: true,
        suggestions: [],
      });
    }

    // Extract categories and tags from wishlist
    const categories = [...new Set(userWishlist.map(item => item.category))];
    const tags = [...new Set(userWishlist.flatMap(item => item.tags || []))];

    // Find matching resources
    const matchingResources = await Resource.find({
      availability: 'available',
      $or: [
        { category: { $in: categories } },
        { tags: { $in: tags } },
      ],
      ngo: { $ne: req.user.id }, // Exclude own resources
    })
      .populate('ngo', 'name profileImage isVerified ratings address')
      .sort({ urgency: -1, createdAt: -1 })
      .limit(20);

    // Find matching NGOs based on categories
    const matchingNGOs = await User.find({
      role: 'ngo',
      isVerified: true,
      _id: { $ne: req.user.id },
      categories: { $in: categories },
    })
      .select('-password -email -phone -documents')
      .limit(10);

    res.status(200).json({
      success: true,
      suggestions: {
        resources: matchingResources,
        ngos: matchingNGOs,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get resources matching a specific wishlist item
// @route   GET /api/match/wishlist/:wishlistId
// @access  Private
export const getMatchesForWishlistItem = async (req, res) => {
  try {
    const wishlistItem = await Wishlist.findById(req.params.wishlistId);

    if (!wishlistItem) {
      return res.status(404).json({ message: 'Wishlist item not found' });
    }

    if (wishlistItem.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const matchingResources = await Resource.find({
      availability: 'available',
      $or: [
        { category: wishlistItem.category },
        { tags: { $in: wishlistItem.tags || [] } },
      ],
      ngo: { $ne: req.user.id },
    })
      .populate('ngo', 'name profileImage isVerified ratings address')
      .sort({ urgency: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      matches: matchingResources,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
