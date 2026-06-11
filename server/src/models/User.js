import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide NGO name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Please provide password'],
    minlength: 6,
    select: false,
  },
  role: {
    type: String,
    enum: ['ngo', 'admin'],
    default: 'ngo',
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  phone: {
    type: String,
    required: [true, 'Please provide phone number'],
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: 'India' },
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number],
      default: [0, 0],
    },
  },
  registrationNumber: {
    type: String,
    required: [true, 'Please provide registration number'],
  },
  registrationDate: {
    type: Date,
  },
  mission: {
    type: String,
    required: [true, 'Please provide mission statement'],
  },
  description: {
    type: String,
  },
  categories: [{
    type: String,
    enum: ['education', 'healthcare', 'environment', 'women_empowerment', 'child_welfare', 'elderly_care', 'disaster_relief', 'animal_welfare', 'rural_development', 'other'],
  }],
  website: String,
  socialMedia: {
    facebook: String,
    twitter: String,
    instagram: String,
    linkedin: String,
  },
  documents: {
    registrationCertificate: String,
    certificate80G: String,
    certificate12A: String,
    panCard: String,
  },
  profileImage: String,
  impactMetrics: {
    beneficiariesServed: { type: Number, default: 0 },
    projectsCompleted: { type: Number, default: 0 },
    volunteersEngaged: { type: Number, default: 0 },
  },
  ratings: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 },
  },
  exchangesCompleted: {
    type: Number,
    default: 0,
  },
  rejectionReason: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Index location for geospatial queries
userSchema.index({ location: '2dsphere' });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;
