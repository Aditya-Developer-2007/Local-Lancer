import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, Users, Briefcase, FileText, CheckCircle, XCircle, Trash2 } from 'lucide-react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { showToast } from '../components/Toast';

const ShopkeeperDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('posted');
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [jobForm, setJobForm] = useState({
    title: '', description: '', category: 'Graphic Design', budget: '', deadline: ''
  });

  const categories = ['Graphic Design', 'Web Development', 'Video Editing', 'Content Writing', 'Social Media', 'Other'];

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/jobs/my/posted', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(response.data.jobs);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchApplicants = async (jobId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/applications/job/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApplicants(response.data.applications);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/jobs', jobForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showToast('Job posted successfully! 🎉', 'success');
      setJobForm({ title: '', description: '', category: 'Graphic Design', budget: '', deadline: '' });
      fetchMyJobs();
      setActiveTab('posted');
    } catch (error) {
      showToast('Failed to post job', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!confirm('Delete this job?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/jobs/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showToast('Job deleted successfully', 'success');
      fetchMyJobs();
    } catch (error) {
      showToast('Failed to delete job', 'error');
    }
  };

  const handleApplicationAction = async (appId, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(`/api/applications/${appId}/status`, 
        { status },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      showToast(`Application ${status}! 🎉`, 'success');
      fetchApplicants(selectedJob._id);
    } catch (error) {
      showToast('Failed to update application', 'error');
    }
  };

  const viewApplicants = (job) => {
    setSelectedJob(job);
    fetchApplicants(job._id);
    setActiveTab('applicants');
  };

  return (
    <div className="min-h-screen bg-dark-950 grid-background flex">
      <Sidebar user={user} onLogout={onLogout} />

      <div className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome, {user?.name}</h1>
          <p className="text-gray-400">Manage your jobs and find talent</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-800/50">
          <button
            onClick={() => setActiveTab('posted')}
            className={`px-4 py-3 text-sm font-medium smooth relative ${
              activeTab === 'posted' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <Briefcase size={18} className="inline mr-2" />
            My Jobs ({jobs.length})
            {activeTab === 'posted' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />}
          </button>
          
          <button
            onClick={() => setActiveTab('post-new')}
            className={`px-4 py-3 text-sm font-medium smooth relative ${
              activeTab === 'post-new' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <PlusCircle size={18} className="inline mr-2" />
            Post New Job
            {activeTab === 'post-new' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />}
          </button>

          {activeTab === 'applicants' && (
            <button className="px-4 py-3 text-sm font-medium text-white relative">
              <Users size={18} className="inline mr-2" />
              Applicants
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {/* POSTED JOBS */}
          {activeTab === 'posted' && (
            <motion.div key="posted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              {jobs.length > 0 ? (
                jobs.map((job) => (
                  <div key={job._id} className="glass-card p-6 rounded-xl">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-2">{job.title}</h3>
                        <p className="text-sm text-gray-400 mb-3 line-clamp-2">{job.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>₹{job.budget.toLocaleString()}</span>
                          <span>•</span>
                          <span>{job.category}</span>
                          <span>•</span>
                          <span>{job.applicantsCount} applicants</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => viewApplicants(job)}
                          className="btn-primary px-4 py-2 text-sm flex items-center gap-1.5"
                        >
                          <Users size={16} />
                          View ({job.applicantsCount})
                        </button>
                        <button
                          onClick={() => handleDeleteJob(job._id)}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg smooth"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20">
                  <Briefcase className="mx-auto mb-4 text-gray-600" size={48} />
                  <p className="text-gray-400 mb-4">No jobs posted yet</p>
                  <button onClick={() => setActiveTab('post-new')} className="btn-primary">
                    Post Your First Job
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* POST NEW JOB */}
          {activeTab === 'post-new' && (
            <motion.div key="post-new" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-3xl">
              <div className="glass-card p-8 rounded-2xl">
                <h2 className="text-2xl font-bold text-white mb-6">Post a New Job</h2>
                
                <form onSubmit={handlePostJob} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Job Title</label>
                    <input
                      type="text"
                      required
                      value={jobForm.title}
                      onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                      className="w-full bg-dark-800 border border-gray-700 text-white px-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                      placeholder="e.g., Design a promotional poster"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                    <textarea
                      required
                      value={jobForm.description}
                      onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                      rows={4}
                      className="w-full bg-dark-800 border border-gray-700 text-white px-4 py-3 rounded-lg text-sm smooth focus:border-primary-500 resize-none"
                      placeholder="Describe what you need..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                      <select
                        value={jobForm.category}
                        onChange={(e) => setJobForm({ ...jobForm, category: e.target.value })}
                        className="w-full bg-dark-800 border border-gray-700 text-white px-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Budget (₹)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={jobForm.budget}
                        onChange={(e) => setJobForm({ ...jobForm, budget: e.target.value })}
                        className="w-full bg-dark-800 border border-gray-700 text-white px-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                        placeholder="500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Deadline</label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={jobForm.deadline}
                      onChange={(e) => setJobForm({ ...jobForm, deadline: e.target.value })}
                      className="w-full bg-dark-800 border border-gray-700 text-white px-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                    />
                  </div>

                  <button type="submit" disabled={isLoading} className="w-full btn-primary py-3 disabled:opacity-50">
                    {isLoading ? 'Posting...' : 'Post Job'}
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* APPLICANTS */}
          {activeTab === 'applicants' && selectedJob && (
            <motion.div key="applicants" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="glass-card p-6 rounded-xl mb-6">
                <h2 className="text-xl font-bold text-white mb-1">{selectedJob.title}</h2>
                <p className="text-sm text-gray-400">{applicants.length} applicants</p>
              </div>

              <div className="space-y-4">
                {applicants.length > 0 ? (
                  applicants.map((app) => (
                    <div key={app._id} className="glass-card p-6 rounded-xl">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1">{app.applicant.name}</h3>
                          <p className="text-sm text-gray-400">{app.applicant.email}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          app.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' :
                          app.status === 'accepted' ? 'bg-green-500/10 text-green-400' :
                          'bg-red-500/10 text-red-400'
                        }`}>
                          {app.status}
                        </span>
                      </div>

                      <div className="bg-dark-800 p-4 rounded-lg mb-4">
                        <div className="text-sm text-gray-400 mb-1">Proposal</div>
                        <p className="text-white">{app.proposal}</p>
                      </div>

                      {app.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApplicationAction(app._id, 'accepted')}
                            className="flex-1 bg-green-500/10 hover:bg-green-500/20 text-green-400 py-2 rounded-lg text-sm font-medium smooth flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle size={16} />
                            Accept
                          </button>
                          <button
                            onClick={() => handleApplicationAction(app._id, 'rejected')}
                            className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 py-2 rounded-lg text-sm font-medium smooth flex items-center justify-center gap-1.5"
                          >
                            <XCircle size={16} />
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-20">
                    <Users className="mx-auto mb-4 text-gray-600" size={48} />
                    <p className="text-gray-400">No applicants yet</p>
                  </div>
                )}
              </div>

              <button
                onClick={() => { setActiveTab('posted'); setSelectedJob(null); }}
                className="mt-6 text-gray-400 hover:text-white text-sm"
              >
                ← Back to My Jobs
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ShopkeeperDashboard;