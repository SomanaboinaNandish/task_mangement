import React from 'react';

export const TaskCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700 animate-pulse space-y-4">
      <div className="flex justify-between">
        <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
        <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
      </div>
      <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
      <div className="space-y-2">
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
      </div>
      <div className="pt-4 border-t border-gray-100 dark:border-gray-700/60 flex justify-between items-center">
        <div className="h-3 w-28 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        <div className="h-7 w-20 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
      </div>
    </div>
  );
};

export const StatCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700 animate-pulse space-y-3">
      <div className="flex justify-between items-center">
        <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
        <div className="h-9 w-9 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
      </div>
      <div className="h-7 w-16 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
    </div>
  );
};

export default TaskCardSkeleton;
