const express = require('express');
const Application = require('../models/Application');
const Job = require('../models/Job');
const Notification = require('../models/Notification');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// SUBMIT APPLICATION - Students can apply to jobs
router.post('/', authMiddleware, async (req, res) => {
  try {
    // Only students can apply
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can apply to jobs' });
    }

    const { jobId, proposal } = req.body;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if student already applied
    const existingApp = await Application.findOne({
      job: jobId,
      applicant: req.user._id
    });

    if (existingApp) {
      return res.status(400).json({ message: 'You have already applied to this job' });
    }

    // Create application
    const application = new Application({
      job: jobId,
      applicant: req.user._id,
      proposal
    });

    await application.save();

    // Update job's applicant count
    job.applicantsCount += 1;
    await job.save();

    // Create notification for job poster
    await Notification.create({
      user: job.postedBy,
      type: 'application',
      title: 'New Application Received',
      message: `Someone applied to your job: ${job.title}`,
      link: `/shopkeeper`
    });

    res.status(201).json({
      message: 'Application submitted successfully',
      application
    });

  } catch (error) {
    res.status(500).json({ message: 'Error submitting application', error: error.message });
  }
});

// GET MY APPLICATIONS - Students can see their applications
router.get('/my', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can access this' });
    }

    const applications = await Application.find({ applicant: req.user._id })
      .populate('job', 'title category budget deadline status')
      .sort({ appliedAt: -1 });

    res.json({ applications });

  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications', error: error.message });
  }
});

// GET APPLICATIONS FOR A JOB - Shopkeeper can see applicants for their job
router.get('/job/:jobId', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'shopkeeper') {
      return res.status(403).json({ message: 'Only shopkeepers can access this' });
    }

    const job = await Job.findById(req.params.jobId);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Ensure the shopkeeper owns this job
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only view applicants for your own jobs' });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email phone skills location')
      .sort({ appliedAt: -1 });

    res.json({ applications });

  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications', error: error.message });
  }
});

// UPDATE APPLICATION STATUS - Shopkeeper accepts/rejects an application
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'shopkeeper') {
      return res.status(403).json({ message: 'Only shopkeepers can update application status' });
    }

    const { status } = req.body; // 'accepted' or 'rejected'
    
    const application = await Application.findById(req.params.id).populate('job');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Verify the shopkeeper owns the job this application is for
    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update applications for your own jobs' });
    }

    application.status = status;
    await application.save();

    // If accepted, you might want to update the job status to 'in-progress'
    if (status === 'accepted') {
      application.job.status = 'in-progress';
      await application.job.save();
    }

    // Create notification for student
    await Notification.create({
      user: application.applicant._id,
      type: status,
      title: status === 'accepted' ? 'Application Accepted! 🎉' : 'Application Update',
      message: `Your application for "${application.job.title}" has been ${status}`,
      link: `/student`
    });

    res.json({
      message: `Application ${status} successfully`,
      application
    });

  } catch (error) {
    res.status(500).json({ message: 'Error updating application', error: error.message });
  }
});

module.exports = router;