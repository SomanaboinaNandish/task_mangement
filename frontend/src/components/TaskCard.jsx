import React from 'react';
import { Calendar, CheckCircle2, Clock, Edit2, Trash2, AlertCircle } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const { _id, title, description, status, priority, dueDate, createdAt } = task;

  const statusColors = {
    Todo: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800/50',
    'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800/50',
    Done: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50',
  };

  const priorityColors = {
    Low: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700',
    Medium: 'bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300 border-orange-200 dark:border-orange-800/50',
    High: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800/50',
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formattedDueDate = formatDate(dueDate);
  const formattedCreatedDate = formatDate(createdAt);
  const isDone = status === 'Done';

  return (
    <div className={`group bg-white dark:bg-gray-800 rounded-2xl p-5 border transition-all duration-150 shadow-xs hover:shadow-md flex flex-col justify-between ${
      isDone ? 'border-gray-200 dark:border-gray-700/60 opacity-85' : 'border-gray-200 dark:border-gray-700'
    }`}>
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[status] || statusColors.Todo}`}>
            {status}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${priorityColors[priority] || priorityColors.Medium}`}>
            {priority} Priority
          </span>
        </div>

        {/* Title */}
        <h3 className={`text-base font-semibold text-gray-900 dark:text-white line-clamp-2 ${
          isDone ? 'line-through text-gray-500 dark:text-gray-400' : ''
        }`}>
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-3 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {/* Footer Info & Actions */}
      <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between gap-2">
        <div className="flex flex-col space-y-1 text-xs text-gray-500 dark:text-gray-400">
          {formattedDueDate ? (
            <div className="flex items-center space-x-1.5">
              <Calendar size={13} className="text-gray-400" />
              <span>Due: {formattedDueDate}</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1.5">
              <Clock size={13} className="text-gray-400" />
              <span>Created: {formattedCreatedDate}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-1">
          <button
            onClick={() => onStatusChange(_id, isDone ? 'Todo' : 'Done')}
            className={`p-2 rounded-lg text-xs font-medium transition-colors ${
              isDone
                ? 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                : 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
            }`}
            title={isDone ? 'Mark as Todo' : 'Mark Complete'}
          >
            <CheckCircle2 size={17} />
          </button>
          <button
            onClick={() => onEdit(task)}
            className="p-2 rounded-lg text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors"
            title="Edit Task"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(_id)}
            className="p-2 rounded-lg text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            title="Delete Task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
