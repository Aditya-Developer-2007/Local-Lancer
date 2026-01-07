import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Briefcase } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const Settings = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-dark-950 grid-background flex">
      <Sidebar user={user} onLogout={onLogout} />

      <div className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Account Settings</h1>
          <p className="text-gray-400">Manage your profile and preferences</p>
        </div>

        <div className="max-w-3xl">
          {/* Profile Card */}
          <div className="glass-card p-8 rounded-2xl mb-6">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-primary-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">{user?.name}</h2>
                <span className="inline-block bg-primary-500/10 text-primary-400 px-3 py-1 rounded-lg text-sm font-medium capitalize">
                  {user?.role}
                </span>
              </div>
            </div>

            {/* Details Grid */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-dark-800 rounded-lg">
                <div className="w-10 h-10 bg-dark-700 rounded-lg flex items-center justify-center">
                  <Mail className="text-gray-400" size={18} />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-400 mb-0.5">Email</div>
                  <div className="text-white font-medium">{user?.email}</div>
                </div>
              </div>

              {user?.phone && (
                <div className="flex items-center gap-4 p-4 bg-dark-800 rounded-lg">
                  <div className="w-10 h-10 bg-dark-700 rounded-lg flex items-center justify-center">
                    <Phone className="text-gray-400" size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-400 mb-0.5">Phone</div>
                    <div className="text-white font-medium">{user.phone}</div>
                  </div>
                </div>
              )}

              {user?.location?.city && (
                <div className="flex items-center gap-4 p-4 bg-dark-800 rounded-lg">
                  <div className="w-10 h-10 bg-dark-700 rounded-lg flex items-center justify-center">
                    <MapPin className="text-gray-400" size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-400 mb-0.5">Location</div>
                    <div className="text-white font-medium">{user.location.city}</div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 p-4 bg-dark-800 rounded-lg">
                <div className="w-10 h-10 bg-dark-700 rounded-lg flex items-center justify-center">
                  <Briefcase className="text-gray-400" size={18} />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-400 mb-0.5">Account Type</div>
                  <div className="text-white font-medium capitalize">{user?.role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-white mb-1">0</div>
              <div className="text-sm text-gray-400">{user?.role === 'student' ? 'Applications' : 'Jobs Posted'}</div>
            </div>
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-white mb-1">0</div>
              <div className="text-sm text-gray-400">{user?.role === 'student' ? 'Accepted' : 'Active Jobs'}</div>
            </div>
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-white mb-1">
                {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short' })}
              </div>
              <div className="text-sm text-gray-400">Joined</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;