import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Briefcase, FileText, X } from 'lucide-react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import GigCard from '../components/GigCard';
import { showToast } from '../components/Toast';

const StudentDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedJob, setSelectedJob] = useState(null);
  const [proposal, setProposal] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const categories = ['all', 'Graphic Design', 'Web Development', 'Video Editing', 'Content Writing', 'Social Media', 'Other'];

  useEffect(() => {
    fetchJobs();
    fetchMyApplications();
  }, [selectedCategory, searchTerm]);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/jobs', {
        headers: { Authorization: `Bearer ${token}` },
        params: { category: selectedCategory, search: searchTerm }
      });
      setJobs(response.data.jobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const fetchMyApplications = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/applications/my', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApplications(response.data.applications);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const handleApply = async () => {
    if (!proposal.trim()) {
      showToast('Please write a proposal', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/applications', 
        { jobId: selectedJob._id, proposal },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      showToast('Application submitted successfully! 🎉', 'success');
      setSelectedJob(null);
      setProposal('');
      fetchJobs();
      fetchMyApplications();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to submit application', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const isJobNearby = (job) => {
    if (!user.location?.city || !job.location?.city) return false;
    return user.location.city === job.location.city;
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400';
      case 'accepted': return 'bg-green-500/10 border-green-500/20 text-green-400';
      case 'rejected': return 'bg-red-500/10 border-red-500/20 text-red-400';
      default: return 'bg-gray-500/10 border-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 grid-background flex">
      <Sidebar user={user} onLogout={onLogout} />

      <div className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.name}</h1>
          <p className="text-gray-400">Find your next opportunity</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-800/50">
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`px-4 py-3 text-sm font-medium smooth relative ${
              activeTab === 'marketplace' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <Briefcase size={18} className="inline mr-2" />
            Marketplace
            {activeTab === 'marketplace' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('applications')}
            className={`px-4 py-3 text-sm font-medium smooth relative ${
              activeTab === 'applications' ? 'text-white' : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <FileText size={18} className="inline mr-2" />
            My Applications ({applications.length})
            {activeTab === 'applications' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {/* MARKETPLACE TAB */}
          {activeTab === 'marketplace' && (
            <motion.div
              key="marketplace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Search & Filter */}
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    placeholder="Search jobs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-dark-900 border border-gray-800 text-white pl-11 pr-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                  />
                </div>

                <div className="w-64 relative">
                  <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={18} />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-dark-900 border border-gray-800 text-white pl-11 pr-4 py-3 rounded-lg text-sm smooth focus:border-primary-500 appearance-none cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat === 'all' ? 'All Categories' : cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Jobs Grid */}
              {jobs.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {jobs.map((job) => (
                    <GigCard
                      key={job._id}
                      job={job}
                      showNearbyBadge={isJobNearby(job)}
                      onClick={() => setSelectedJob(job)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <Briefcase className="mx-auto mb-4 text-gray-600" size={48} />
                  <p className="text-gray-400">No jobs found</p>
                </div>
              )}
            </motion.div>
          )}

          {/* APPLICATIONS TAB */}
          {activeTab === 'applications' && (
            <motion.div
              key="applications"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {applications.length > 0 ? (
                applications.map((app) => (
                  <div key={app._id} className="glass-card p-6 rounded-xl">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-1">{app.job.title}</h3>
                        <p className="text-sm text-gray-400">{app.proposal}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>₹{app.job.budget.toLocaleString()}</span>
                      <span>•</span>
                      <span>{new Date(app.appliedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20">
                  <FileText className="mx-auto mb-4 text-gray-600" size={48} />
                  <p className="text-gray-400">No applications yet</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Apply Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-8 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
            >
              <button
                onClick={() => setSelectedJob(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>

              <h2 className="text-2xl font-bold text-white mb-2">{selectedJob.title}</h2>
              <p className="text-gray-400 mb-6">{selectedJob.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-dark-800 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Budget</div>
                  <div className="text-xl font-bold text-white">₹{selectedJob.budget.toLocaleString()}</div>
                </div>
                <div className="bg-dark-800 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Deadline</div>
                  <div className="text-xl font-bold text-white">
                    {new Date(selectedJob.deadline).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">Your Proposal</label>
                <textarea
                  value={proposal}
                  onChange={(e) => setProposal(e.target.value)}
                  rows={5}
                  className="w-full bg-dark-800 border border-gray-700 text-white p-4 rounded-lg text-sm smooth focus:border-primary-500 resize-none"
                  placeholder="Explain why you're the best fit..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleApply}
                  disabled={isLoading}
                  className="flex-1 btn-primary py-3 disabled:opacity-50"
                >
                  {isLoading ? 'Submitting...' : 'Submit Application'}
                </button>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-6 bg-dark-800 text-gray-300 py-3 rounded-lg hover:bg-dark-700 smooth"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentDashboard;