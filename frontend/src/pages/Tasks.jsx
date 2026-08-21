import React, { useState, useEffect, useCallback } from 'react';
import taskService from '../services/taskService';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import ConfirmDialog from '../components/ConfirmDialog';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';
import { TaskCardSkeleton } from '../components/Skeleton';
import ErrorMessage from '../components/ErrorMessage';
import { Search, Plus, Filter, ArrowUpDown, RefreshCw } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 9, totalTasks: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters & Sorting state
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [priority, setPriority] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [page, setPage] = useState(1);

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const params = {
        page,
        limit: 9,
        sortBy,
        order,
      };

      if (search.trim()) params.search = search.trim();
      if (status !== 'All') params.status = status;
      if (priority !== 'All') params.priority = priority;

      const data = await taskService.getTasks(params);
      setTasks(data.tasks || []);
      setPagination(data.pagination || { page: 1, limit: 9, totalTasks: 0, totalPages: 1 });
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      setError(err.response?.data?.message || 'Unable to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [page, search, status, priority, sortBy, order]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Reset to page 1 on filter changes
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
    setPage(1);
  };

  const handlePriorityChange = (e) => {
    setPriority(e.target.value);
    setPage(1);
  };

  const handleSortByChange = (e) => {
    setSortBy(e.target.value);
    setPage(1);
  };

  const toggleSortOrder = () => {
    setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    setPage(1);
  };

  // CRUD Actions
  const handleCreateClick = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (id) => {
    setDeletingTaskId(id);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      setIsSaving(true);
      if (editingTask) {
        await taskService.updateTask(editingTask._id, formData);
      } else {
        await taskService.createTask(formData);
      }
      setIsFormOpen(false);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save task');
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTaskId) return;
    try {
      setIsDeleting(true);
      await taskService.deleteTask(deletingTaskId);
      setIsDeleteOpen(false);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete task');
    } finally {
      setIsDeleting(false);
      setDeletingTaskId(null);
    }
  };

  const handleQuickStatusUpdate = async (id, newStatus) => {
    try {
      await taskService.updateTask(id, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const isFiltered = search.trim() !== '' || status !== 'All' || priority !== 'All';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Task Tracker</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Create, filter, sort, and organize your work items efficiently
          </p>
        </div>
        <button
          onClick={handleCreateClick}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-md shadow-indigo-600/20 self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>New Task</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-200/80 dark:border-gray-700/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search size={16} />
          </div>
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={handleSearchChange}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>

        {/* Dropdowns & Sort */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Status Filter */}
          <div className="flex items-center space-x-1 bg-gray-50 dark:bg-gray-900 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs">
            <Filter size={14} className="text-gray-400" />
            <select
              value={status}
              onChange={handleStatusChange}
              className="bg-transparent text-gray-700 dark:text-gray-200 font-medium outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div className="flex items-center space-x-1 bg-gray-50 dark:bg-gray-900 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs">
            <select
              value={priority}
              onChange={handlePriorityChange}
              className="bg-transparent text-gray-700 dark:text-gray-200 font-medium outline-none cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center space-x-1 bg-gray-50 dark:bg-gray-900 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs">
            <span className="text-gray-400">Sort:</span>
            <select
              value={sortBy}
              onChange={handleSortByChange}
              className="bg-transparent text-gray-700 dark:text-gray-200 font-medium outline-none cursor-pointer"
            >
              <option value="createdAt">Created Date</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
            </select>
          </div>

          {/* Order Toggle */}
          <button
            onClick={toggleSortOrder}
            className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title={`Order: ${order.toUpperCase()}`}
          >
            <ArrowUpDown size={14} />
          </button>
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchTasks} />}

      {/* Task Grid / Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <TaskCardSkeleton />
          <TaskCardSkeleton />
          <TaskCardSkeleton />
          <TaskCardSkeleton />
          <TaskCardSkeleton />
          <TaskCardSkeleton />
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState isFiltered={isFiltered} onCreateClick={handleCreateClick} />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
                onStatusChange={handleQuickStatusUpdate}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination pagination={pagination} onPageChange={(p) => setPage(p)} />
        </>
      )}

      {/* Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
        isSaving={isSaving}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Task?"
        message="Are you sure you want to delete this task? This action cannot be undone."
        isConfirming={isDeleting}
      />
    </div>
  );
};

export default Tasks;
