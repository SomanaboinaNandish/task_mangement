import React from 'react';
import { ClipboardList, FilterX, Plus } from 'lucide-react';

const EmptyState = ({ isFiltered = false, onCreateClick }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center flex flex-col items-center justify-center my-6">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
        {isFiltered ? <FilterX size={32} /> : <ClipboardList size={32} />}
      </div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
        {isFiltered ? 'No matching tasks found' : 'No tasks created yet'}
      </h3>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 max-w-sm">
        {isFiltered
          ? 'Try adjusting your search query, status, or priority filters to find what you are looking for.'
          : 'Create your first task to start tracking your workflow and boosting productivity.'}
      </p>

      {!isFiltered && onCreateClick && (
        <button
          onClick={onCreateClick}
          className="mt-6 inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-md shadow-indigo-600/20"
        >
          <Plus size={18} />
          <span>Create Task</span>
        </button>
      )}
    </div>
  );
};

export default EmptyState;
