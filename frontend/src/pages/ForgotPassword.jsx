import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Briefcase, ArrowLeft } from 'lucide-react';
import axios from 'axios';
import { showToast } from '../components/Toast';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: email, 2: code & new password
  const [email, setEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendCode = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post('/api/auth/forgot-password', { email });
      showToast('Reset code sent! Check the response below.', 'success');
      // In development, the code is returned in response
      if (response.data.resetCode) {
        showToast(`Your reset code is: ${response.data.resetCode}`, 'info');
      }
      setStep(2);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to send reset code', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await axios.post('/api/auth/reset-password', {
        email,
        resetCode,
        newPassword
      });
      showToast('Password reset successful! Please login.', 'success');
      setTimeout(() => navigate('/login'), 2000);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to reset password', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 grid-background flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Briefcase className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            {step === 1 ? 'Forgot Password?' : 'Reset Password'}
          </h1>
          <p className="text-gray-400">
            {step === 1 ? 'Enter your email to receive a reset code' : 'Enter the code and your new password'}
          </p>
        </div>

        {/* Form */}
        <div className="glass-card p-8 rounded-2xl">
          {step === 1 ? (
            // Step 1: Enter Email
            <form onSubmit={handleSendCode} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? 'Sending...' : 'Send Reset Code'}
                <ArrowRight size={18} />
              </button>
            </form>
          ) : (
            // Step 2: Enter Code & New Password
            <form onSubmit={handleResetPassword} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Reset Code</label>
                <input
                  type="text"
                  required
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  className="w-full bg-dark-800 border border-gray-700 text-white px-4 py-3 rounded-lg text-sm smooth focus:border-primary-500 text-center text-lg font-mono tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-dark-800 border border-gray-700 text-white pl-11 pr-4 py-3 rounded-lg text-sm smooth focus:border-primary-500"
                    placeholder="Min. 6 characters"
                    minLength={6}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary py-3 disabled:opacity-50"
              >
                {isLoading ? 'Resetting...' : 'Reset Password'}
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-sm text-gray-400 hover:text-white smooth"
              >
                ← Back to email
              </button>
            </form>
          )}
        </div>

        <button
          onClick={() => navigate('/login')}
          className="w-full text-center text-gray-500 hover:text-gray-400 text-sm mt-6 flex items-center justify-center gap-2"
        >
          <ArrowLeft size={16} />
          Back to login
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;