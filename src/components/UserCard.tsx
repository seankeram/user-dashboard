import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import type { CombinedUser } from '../types';
import { Button } from './Button';

interface UserCardProps {
  user: CombinedUser;
  onView: (id: number) => void;
  onDelete?: (id: number) => void;
  isLocal?: boolean;
}

export const UserCard = ({ user, onView, onDelete, isLocal }: UserCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => onView(user.id)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
            {user.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {user.email}
          </p>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {user.company.name}
          </p>
        </div>
        {isLocal && onDelete && (
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(user.id);
            }}
          >
            <Button
              variant="danger"
              size="sm"
              className="p-2"
              aria-label="Delete user"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </motion.div>
        )}
      </div>
      <Button
        variant="primary"
        size="sm"
        className="w-full"
        onClick={(e) => {
          e.stopPropagation();
          onView(user.id);
        }}
      >
        View Details
      </Button>
    </motion.div>
  );
};

