import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Briefcase, Users, Shield, Zap, CheckCircle2, TrendingUp } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Users, title: 'Local Connections', desc: 'Connect with talented students in your campus area' },
    { icon: Zap, title: 'Quick Turnaround', desc: 'Post jobs and get applications within hours' },
    { icon: Shield, title: 'Secure Platform', desc: 'JWT authentication and verified profiles' },
    { icon: TrendingUp, title: 'Track Progress', desc: 'Monitor all your jobs and applications in one place' }
  ];

  return (
    <div className="min-h-screen bg-dark-950 grid-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2.5"
          >
            <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
              <Briefcase className="text-white" size={20} />
            </div>
            <span className="text-white text-lg font-semibold">LocalLancer</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => navigate('/login')}
              className="text-gray-400 hover:text-white px-4 py-2 rounded-lg hover:bg-dark-800 smooth"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="btn-primary"
            >
              Get Started
            </button>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-1.5 mb-6">
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                <span className="text-sm text-primary-400 font-medium">Campus Freelance Marketplace</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Find Talent.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                  Earn Money.
                </span>
              </h1>

              <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
                The premier marketplace connecting local businesses with skilled university students for freelance opportunities.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/signup')}
                  className="btn-primary px-8 py-4 text-lg flex items-center gap-2"
                >
                  Start Earning Today
                  <ArrowRight size={20} />
                </motion.button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 text-lg font-medium text-gray-300 hover:text-white border border-gray-800 hover:border-gray-700 rounded-lg smooth"
                >
                  Sign In
                </button>
              </div>

              <div className="flex items-center justify-center gap-8 mt-12 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>No fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>Verified users</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>Secure payments</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              A complete platform designed for campus freelancing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card-hover p-6 rounded-xl"
                >
                  <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-primary-500" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="glass-card rounded-2xl p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '500+', label: 'Active Users' },
                { value: '1000+', label: 'Jobs Posted' },
                { value: '95%', label: 'Success Rate' },
                { value: '₹10L+', label: 'Total Earned' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              Join thousands of students and businesses already using LocalLancer
            </p>
            <button
              onClick={() => navigate('/signup')}
              className="btn-primary px-10 py-4 text-lg"
            >
              Create Free Account
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          © 2026 LocalLancer. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default HomePage;