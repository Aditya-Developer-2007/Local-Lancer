import { motion } from 'framer-motion';
import { MapPin, Calendar, DollarSign, Clock } from 'lucide-react';

const GigCard = ({ job, onClick, showNearbyBadge = false }) => {
  const daysLeft = Math.ceil((new Date(job.deadline) - new Date()) / (1000 * 60 * 60 * 24));
  const isUrgent = daysLeft <= 3;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="glass-card-hover p-6 rounded-xl cursor-pointer relative"
    >
      {/* Nearby Badge */}
      {showNearbyBadge && (
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-400 px-2.5 py-1 rounded-full text-xs font-medium">
            <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
            Nearby
          </span>
        </div>
      )}

      {/* Title & Category */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">{job.title}</h3>
        <span className="inline-block text-xs font-medium text-gray-400 bg-dark-800 px-3 py-1 rounded-full">
          {job.category}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-400 mb-4 line-clamp-2 leading-relaxed">
        {job.description}
      </p>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-gray-400">
            <DollarSign size={16} />
            <span>Budget</span>
          </div>
          <span className="font-semibold text-white">₹{job.budget.toLocaleString()}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-gray-400">
            <Calendar size={16} />
            <span>Deadline</span>
          </div>
          <span className="text-gray-300">
            {new Date(job.deadline).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-800/50">
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <MapPin size={14} />
          <span>{job.location?.city || 'Remote'}</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <Clock size={14} className={isUrgent ? 'text-red-400' : 'text-gray-500'} />
          <span className={isUrgent ? 'text-red-400 font-medium' : 'text-gray-500'}>
            {daysLeft}d left
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default GigCard;