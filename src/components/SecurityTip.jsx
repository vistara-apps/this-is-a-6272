import React from 'react';
import InfoCard from './InfoCard';
import { CheckCircle, Circle, AlertTriangle, Shield } from 'lucide-react';

const SecurityTip = ({ item, isCompleted, onToggle, variant = 'actionable' }) => {
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'medium':
        return <Shield className="w-4 h-4 text-yellow-500" />;
      case 'low':
        return <Shield className="w-4 h-4 text-green-500" />;
      default:
        return <Shield className="w-4 h-4 text-gray-500" />;
    }
  };

  const getPriorityLabel = (priority) => {
    return priority.charAt(0).toUpperCase() + priority.slice(1);
  };

  return (
    <InfoCard 
      variant="compact" 
      className={`cursor-pointer transition-all ${
        isCompleted 
          ? 'opacity-75 dark:bg-green-900/20 bg-green-50 border-green-200 dark:border-green-800' 
          : 'hover:shadow-card-dark'
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 mt-1">
          {isCompleted ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : (
            <Circle className="w-6 h-6 dark:text-dark-text-secondary text-text-secondary" />
          )}
        </div>
        
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className={`font-semibold ${
              isCompleted 
                ? 'line-through dark:text-dark-text-secondary text-text-secondary' 
                : 'dark:text-dark-text-primary text-text-primary'
            }`}>
              {item.title}
            </h4>
            <div className="flex items-center space-x-2">
              {getPriorityIcon(item.priority)}
              <span className="text-xs font-medium px-2 py-1 rounded-full dark:bg-dark-surface-2 bg-gray-100 dark:text-dark-text-secondary text-text-secondary">
                {getPriorityLabel(item.priority)}
              </span>
            </div>
          </div>
          
          <p className={`text-sm ${
            isCompleted 
              ? 'dark:text-dark-text-secondary text-text-secondary' 
              : 'dark:text-dark-text-secondary text-text-secondary'
          }`}>
            {item.description}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="text-xs px-2 py-1 rounded-full dark:bg-dark-surface-2 bg-gray-100 dark:text-dark-text-secondary text-text-secondary">
              {item.category}
            </span>
            <span className={`text-xs font-medium ${
              isCompleted ? 'text-green-500' : 'dark:text-dark-accent text-accent'
            }`}>
              {isCompleted ? 'Completed' : 'Click to mark as done'}
            </span>
          </div>
        </div>
      </div>
    </InfoCard>
  );
};

export default SecurityTip;