const mongoose = require('mongoose');

// Define the Job Schema
const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Job description is required']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Graphic Design', 'Web Development', 'Video Editing', 'Content Writing', 'Social Media', 'Other']
  },
  budget: {
    type: Number,
    required: [true, 'Budget is required'],
    min: 0
  },
  deadline: {
    type: Date,
    required: [true, 'Deadline is required']
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'completed', 'cancelled'],
    default: 'open'
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to the User who posted this job
    required: true
  },
  location: {
    city: String,
    latitude: Number,
    longitude: Number
  },
  applicantsCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Job', jobSchema);