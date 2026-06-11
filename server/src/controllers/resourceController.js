import Resource from '../models/Resource.js';

// @desc    Create new resource listing
// @route   POST /api/resources
// @access  Private
export const createResource = async (req, res) => {
  try {
    const resourceData = {
      ...req.body,
      ngo: req.user.id,
    };

    const resource = await Resource.create(resourceData);

    res.status(201).json({
      success: true,
      resource,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all resources
// @route   GET /api/resources
// @access  Public
export const getResources = async (req, res) => {
  try {
    const { category, condition, exchangeType, urgency, city, state, availability, radius, coordinates } = req.query;
    const query = { availability: 'available' };

    if (category) query.category = category;
    if (condition) query.condition = condition;
    if (exchangeType) query.exchangeType = exchangeType;
    if (urgency) query.urgency = urgency;
    if (availability) query.availability = availability;

    if (city || state) {
      query['location.city'] = new RegExp(city, 'i');
      if (state) query['location.state'] = new RegExp(state, 'i');
    }

    // Radius-based search using geospatial query
    if (radius && coordinates) {
      const [lng, lat] = coordinates.split(',').map(c => parseFloat(c.trim()));
      const radiusInMeters = parseFloat(radius) * 1000; // Convert km to meters
      
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat],
          },
          $maxDistance: radiusInMeters,
        },
      };
    }

    const resources = await Resource.find(query)
      .populate('ngo', 'name profileImage isVerified ratings')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      resources,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single resource
// @route   GET /api/resources/:id
// @access  Public
export const getResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate('ngo', 'name email phone address profileImage isVerified ratings');

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Increment view count
    resource.views += 1;
    await resource.save();

    res.status(200).json({
      success: true,
      resource,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update resource
// @route   PUT /api/resources/:id
// @access  Private
export const updateResource = async (req, res) => {
  try {
    let resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Check ownership
    if (resource.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this resource' });
    }

    resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      resource,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete resource
// @route   DELETE /api/resources/:id
// @access  Private
export const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Check ownership
    if (resource.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this resource' });
    }

    await resource.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Resource deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my resources
// @route   GET /api/resources/my/resources
// @access  Private
export const getMyResources = async (req, res) => {
  try {
    const resources = await Resource.find({ ngo: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      resources,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update resource availability
// @route   PUT /api/resources/:id/availability
// @access  Private
export const updateAvailability = async (req, res) => {
  try {
    const { availability } = req.body;

    if (!['available', 'reserved', 'fulfilled', 'unavailable'].includes(availability)) {
      return res.status(400).json({ message: 'Invalid availability status' });
    }

    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Check ownership
    if (resource.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this resource' });
    }

    resource.availability = availability;
    resource.updatedAt = Date.now();
    await resource.save();

    res.status(200).json({
      success: true,
      resource,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload resource photos
// @route   POST /api/resources/:id/photos
// @access  Private
export const uploadResourcePhotos = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Check ownership
    if (resource.ngo.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this resource' });
    }

    if (req.files && req.files.photos) {
      const photoPaths = req.files.photos.map(file => file.path);
      resource.photos = [...resource.photos, ...photoPaths];
    }

    await resource.save();

    res.status(200).json({
      success: true,
      photos: resource.photos,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
