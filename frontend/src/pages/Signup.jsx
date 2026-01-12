import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, MapPin, Briefcase, GraduationCap, Store, Eye, EyeOff, Building2 } from 'lucide-react';
import axios from 'axios';

const Signup = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'student',
    businessName: '',
    collegeName: '',
    location: { city: '', latitude: null, longitude: null }
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            location: {
              city: 'Your City',
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            }
          }));
        }
      );
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post('/api/auth/signup', formData);
      onLogin(response.data.user, response.data.token);
      navigate(`/${response.data.user.role}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 grid-background flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4">
            {/* <Briefcase className="text-white" size={24} /> */}
             <img src="/public/logo.png" alt="logo" className='w-8'/>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Create your account</h1>
          <p className="text-gray-400">Join LocalLancer and start earning</p>
        </div>

        {/* Form */}
        <div className="glass-card p-8 rounded-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">I want to join as</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'student' })}
                  className={`p-4 rounded-lg border-2 smooth text-center ${
                    formData.role === 'student'
                      ? 'bg-primary-600 border-primary-600 text-white'
                      : 'border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <GraduationCap size={24} className="mx-auto mb-2" />
                  <div className="font-medium">Student</div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'shopkeeper' })}
                  className={`p-4 rounded-lg border-2 smooth text-center ${
                    formData.role === 'shopkeeper'
                      ? 'bg-primary-600 border-primary-600 text-white'
                      : 'border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <Store size={24} className="mx-auto mb-2" />
                  <div className="font-medium">Business</div>
                </button>
              </div>
            </div>

            {/* Business/College Name based on role */}
            {formData.role === 'shopkeeper' && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Business Name</label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    required
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                    placeholder="Your Business Name"
                  />
                </div>
              </div>
            )}

            {formData.role === 'student' && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">College/University Name</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    required
                    value={formData.collegeName}
                    onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                    className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                    placeholder="Your College Name"
                  />
                </div>
              </div>
            )}

            {/* Name & Phone */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-4 py-2.5 rounded-lg text-sm smooth focus:border-primary-500"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-4 py-2.5 rounded-lg text-sm smooth focus:border-primary-500"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Password with Show/Hide */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-12 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                  placeholder="Min. 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">City</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="text"
                  value={formData.location.city}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    location: { ...formData.location, city: e.target.value }
                  })}
                  className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                  placeholder="Delhi"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-3 disabled:opacity-50"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-400">Already have an account? </span>
            <button onClick={() => navigate('/login')} className="text-primary-500 hover:text-primary-400 font-medium">
              Login here
            </button>
          </div>
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full text-center text-gray-500 hover:text-gray-400 text-sm mt-6"
        >
          ← Back to home
        </button>
      </div>
    </div>
  );
};

export default Signup;