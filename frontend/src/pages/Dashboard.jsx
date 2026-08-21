import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import taskService from '../services/taskService';
import StatCard from '../components/StatCard';
import { StatCardSkeleton } from '../components/Skeleton';
import ErrorMessage from '../components/ErrorMessage';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  CheckCircle2,
  Clock,
  CheckSquare,
  TrendingUp,
  Plus,
  ArrowRight,
  Calendar,
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      const [analyticsData, tasksData] = await Promise.all([
        taskService.getAnalytics(),
        taskService.getTasks({ limit: 5, sortBy: 'createdAt', order: 'desc' }),
      ]);
      setAnalytics(analyticsData);
      setRecentTasks(tasksData.tasks || []);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err.response?.data?.message || 'Unable to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Status Chart Data
  const statusChartData = analytics
    ? [
        { name: 'Todo', value: analytics.todoTasks, color: '#f59e0b' },
        { name: 'In Progress', value: analytics.inProgressTasks, color: '#3b82f6' },
        { name: 'Done', value: analytics.completedTasks, color: '#10b981' },
      ]
    : [];

  // Priority Chart Data
  const priorityChartData = analytics
    ? [
        { name: 'Low', count: analytics.lowPriorityTasks, fill: '#9ca3af' },
        { name: 'Medium', count: analytics.mediumPriorityTasks, fill: '#f97316' },
        { name: 'High', count: analytics.highPriorityTasks, fill: '#ef4444' },
      ]
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Hello, {user?.name || 'User'} 👋
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Here is a snapshot of your task management metrics and progress
          </p>
        </div>
        <Link
          to="/tasks"
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-md shadow-indigo-600/20 self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>Manage Tasks</span>
        </Link>
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchDashboardData} />}

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <StatCard
              title="Total Tasks"
              value={analytics?.totalTasks || 0}
              icon={CheckSquare}
              color="indigo"
            />
            <StatCard
              title="Completed"
              value={analytics?.completedTasks || 0}
              icon={CheckCircle2}
              color="emerald"
            />
            <StatCard
              title="Pending"
              value={analytics?.pendingTasks || 0}
              icon={Clock}
              color="amber"
            />
            <StatCard
              title="Completion Rate"
              value={`${analytics?.completionPercentage || 0}%`}
              icon={TrendingUp}
              color="violet"
            />
          </>
        )}
      </div>

      {/* Charts Row */}
      {!loading && analytics && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Breakdown */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200/80 dark:border-gray-700/80 shadow-xs">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
              Status Breakdown
            </h3>
            {analytics.totalTasks === 0 ? (
              <div className="h-64 flex items-center justify-center text-sm text-gray-400">
                No tasks available for status visualization
              </div>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {statusChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        border: 'none',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Priority Breakdown */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200/80 dark:border-gray-700/80 shadow-xs">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
              Tasks by Priority
            </h3>
            {analytics.totalTasks === 0 ? (
              <div className="h-64 flex items-center justify-center text-sm text-gray-400">
                No tasks available for priority visualization
              </div>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={priorityChartData}>
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" allowDecimals={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        border: 'none',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                      {priorityChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recent Tasks List */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200/80 dark:border-gray-700/80 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Recent Tasks</h3>
          <Link
            to="/tasks"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentTasks.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 py-4 text-center">
            No recent tasks found.
          </p>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-700/60">
            {recentTasks.map((task) => (
              <div
                key={task._id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      task.status === 'Done'
                        ? 'bg-emerald-500'
                        : task.status === 'In Progress'
                        ? 'bg-blue-500'
                        : 'bg-amber-500'
                    }`}
                  />
                  <div>
                    <h4
                      className={`text-sm font-medium text-gray-900 dark:text-white ${
                        task.status === 'Done' ? 'line-through text-gray-400' : ''
                      }`}
                    >
                      {task.title}
                    </h4>
                    {task.description && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                        {task.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs">
                  <span
                    className={`px-2 py-0.5 rounded-md font-medium ${
                      task.priority === 'High'
                        ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                        : task.priority === 'Medium'
                        ? 'bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                    }`}
                  >
                    {task.priority}
                  </span>
                  {task.dueDate && (
                    <span className="text-gray-400 flex items-center space-x-1">
                      <Calendar size={12} />
                      <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
