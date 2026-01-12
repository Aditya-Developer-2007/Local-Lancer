const express = require('express');
const Application = require('../models/Application');
const Job = require('../models/Job');
const Notification = require('../models/Notification');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can apply to jobs' });
    }

    const { jobId, proposal } = req.body;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const existingApp = await Application.findOne({
      job: jobId,
      applicant: req.user._id
    });

    if (existingApp) {
      return res.status(400).json({ message: 'You have already applied to this job' });
    }

    const application = new Application({
      job: jobId,
      applicant: req.user._id,
      proposal
    });

    await application.save();

    job.applicantsCount += 1;
    await job.save();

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

router.get('/job/:jobId', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'shopkeeper') {
      return res.status(403).json({ message: 'Only shopkeepers can access this' });
    }

    const job = await Job.findById(req.params.jobId);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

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

router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'shopkeeper') {
      return res.status(403).json({ message: 'Only shopkeepers can update application status' });
    }

    const { status } = req.body; 
    
    const application = await Application.findById(req.params.id).populate('job');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update applications for your own jobs' });
    }

    application.status = status;
    await application.save();

    if (status === 'accepted') {
      application.job.status = 'in-progress';
      await application.job.save();
    }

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