import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Briefcase, Settings, LogOut, Users, PlusCircle, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Sidebar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [notificationCount, setNotificationCount] = useState(0);

  const studentNavItems = [
    { icon: Home, label: 'Marketplace', path: '/student' },
    { icon: Briefcase, label: 'Applications', path: '/student' },
    { icon: Settings, label: 'Settings', path: '/settings' }
  ];

  const shopkeeperNavItems = [
    { icon: Home, label: 'Dashboard', path: '/shopkeeper' },
    { icon: PlusCircle, label: 'Post Job', path: '/shopkeeper' },
    { icon: Users, label: 'Manage', path: '/shopkeeper' },
    { icon: Settings, label: 'Settings', path: '/settings' }
  ];

  const navItems = user?.role === 'student' ? studentNavItems : shopkeeperNavItems;

  // Fetch notification count
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('/api/notifications', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotificationCount(response.data.unreadCount || 0);
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-dark-900 border-r border-gray-800/50 p-6 flex flex-col">
      {/* Logo & Notification Bell */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-2.5 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              {/* <Briefcase className="text-white" size={20} /> */}
               <img src="/public/logo.png" alt="logo" className='w-8'/>
            </div>
            <span className="text-white text-lg font-semibold">LocalLancer</span>
          </div>
          
          {/* Notification Bell */}
          <button className="relative p-2 rounded-lg hover:bg-dark-800 smooth">
            <Bell className="text-gray-400" size={20} />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
          </button>
        </div>

        {/* User Card */}
        <div className="glass-card p-4 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-semibold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium truncate">{user?.name}</div>
              <div className="text-gray-400 text-xs capitalize">{user?.role}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium smooth ${
                isActive 
                  ? 'bg-primary-600 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-dark-800'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={onLogout}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 smooth mt-4"
      >
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;