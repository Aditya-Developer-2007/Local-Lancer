const express = require('express');
const Job = require('../models/Job');
const Application = require('../models/Application');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// CREATE JOB - Shopkeepers can post new jobs
router.post('/', authMiddleware, async (req, res) => {
  try {
    // Only shopkeepers can post jobs
    if (req.user.role !== 'shopkeeper') {
      return res.status(403).json({ message: 'Only shopkeepers can post jobs' });
    }

    const { title, description, category, budget, deadline, location } = req.body;

    const job = new Job({
      title,
      description,
      category,
      budget,
      deadline,
      postedBy: req.user._id,
      location: location || req.user.location
    });

    await job.save();

    res.status(201).json({
      message: 'Job posted successfully',
      job
    });

  } catch (error) {
    res.status(500).json({ message: 'Error creating job', error: error.message });
  }
});

// GET ALL JOBS - Fetch all available jobs (with filtering)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { category, search } = req.query;
    
    // Build query filter
    let filter = { status: 'open' };
    
    if (category && category !== 'all') {
      filter.category = category;
    }
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } }, // Case-insensitive search
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const jobs = await Job.find(filter)
      .populate('postedBy', 'name email location')
      .sort({ createdAt: -1 }); // Newest first

    res.json({ jobs });

  } catch (error) {
    res.status(500).json({ message: 'Error fetching jobs', error: error.message });
  }
});

// GET SINGLE JOB - Fetch details of a specific job
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'name email phone location');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json({ job });

  } catch (error) {
    res.status(500).json({ message: 'Error fetching job', error: error.message });
  }
});

// GET MY POSTED JOBS - Shopkeeper can see their own posted jobs
router.get('/my/posted', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'shopkeeper') {
      return res.status(403).json({ message: 'Only shopkeepers can access this' });
    }

    const jobs = await Job.find({ postedBy: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ jobs });

  } catch (error) {
    res.status(500).json({ message: 'Error fetching posted jobs', error: error.message });
  }
});

// UPDATE JOB STATUS - Shopkeeper can update job status
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if the user is the owner of this job
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own jobs' });
    }

    job.status = status;
    await job.save();

    res.json({ message: 'Job status updated', job });

  } catch (error) {
    res.status(500).json({ message: 'Error updating job', error: error.message });
  }
});

// DELETE JOB - Shopkeeper can delete their own job
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own jobs' });
    }

    await Job.findByIdAndDelete(req.params.id);
    await Application.deleteMany({ job: req.params.id }); // Also delete all applications

    res.json({ message: 'Job deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Error deleting job', error: error.message });
  }
});

module.exports = router;