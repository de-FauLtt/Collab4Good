import Wishlist from '../models/Wishlist.js';

// @desc    Create new wishlist item
// @route   POST /api/wishlist
// @access  Private
export const createWishlistItem = async (req, res) => {
  try {
    const wishlistData = {
      ...req.body,
      ngo: req.user.id,
    };

    const wishlistItem = await Wishlist.create(wishlistData);

    res.status(201).json({
      success: true,
      wishlistItem,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all wishlist items
// @route   GET /api/wishlist
// @access  Public
export const getWishlistItems = async (req, res) => {
  try {
    const { category, urgency, status } = req.query;
    const query = { status: 'open' };

    if (category) query.category = category;
    if (urgency) query.urgency = urgency;
    if (status) query.status = status;

    const wishlistItems = await Wishlist.find(query)
      .populate('ngo', 'name profileImage isVerified address')
      .sort({ urgency: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: wishlistItems.length,
      wishlistItems,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my wishlist items
// @route   GET /api/wishlist/my
// @access  Private
export const getMyWishlistItems = async (req, res) => {
  try {
    const wishlistItems = await Wishlist.find({ ngo: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: wishlistItems.length,
      wishlistItems,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update wishlist item
// @route   PUT /api/wishlist/:id
// @access  Private
export const updateWishlistItem = async (req, res) => {
  try {
    let wishlistItem = await Wishlist.findById(req.params.id);

    if (!wishlistItem) {
      return res.status(404).json({ message: 'Wishlist item not found' });
    }

    // Check ownership
    if (wishlistItem.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this wishlist item' });
    }

    wishlistItem = await Wishlist.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      wishlistItem,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete wishlist item
// @route   DELETE /api/wishlist/:id
// @access  Private
export const deleteWishlistItem = async (req, res) => {
  try {
    const wishlistItem = await Wishlist.findById(req.params.id);

    if (!wishlistItem) {
      return res.status(404).json({ message: 'Wishlist item not found' });
    }

    // Check ownership
    if (wishlistItem.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this wishlist item' });
    }

    await wishlistItem.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Wishlist item deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update wishlist item status
// @route   PUT /api/wishlist/:id/status
// @access  Private
export const updateWishlistStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['open', 'in_progress', 'fulfilled', 'closed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const wishlistItem = await Wishlist.findById(req.params.id);

    if (!wishlistItem) {
      return res.status(404).json({ message: 'Wishlist item not found' });
    }

    // Check ownership
    if (wishlistItem.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this wishlist item' });
    }

    wishlistItem.status = status;
    wishlistItem.updatedAt = Date.now();
    await wishlistItem.save();

    res.status(200).json({
      success: true,
      wishlistItem,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
