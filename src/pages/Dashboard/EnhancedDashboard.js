import React from 'react';
import { useQuery } from 'react-query';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Chip,
  Avatar,
  LinearProgress,
  Container,
} from '@mui/material';
import {
  Assignment as TaskIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
  Person as PersonIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { tasksAPI, projectsAPI } from '../../services/api';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import StatCard from '../../components/UI/StatCard';
import FloatingCard from '../../components/UI/FloatingCard';
import { format } from 'date-fns';
import {
  PieChart, Pie, Cell, Legend, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';

const EnhancedDashboard = () => {
  const navigate = useNavigate();

  const { data: statsData, isLoading: statsLoading } = useQuery(
    'dashboardStats',
    tasksAPI.getDashboardStats,
    {
      select: (response) => response.data.data.stats,
    }
  );

  const { data: recentTasksData, isLoading: tasksLoading } = useQuery(
    'recentTasks',
    () => tasksAPI.getTasks({ limit: 5, sort: '-createdAt' }),
    {
      select: (response) => response.data.data.tasks,
    }
  );

  const { data: projectsData, isLoading: projectsLoading } = useQuery(
    'recentProjects',
    () => projectsAPI.getProjects({ limit: 5 }),
    {
      select: (response) => response.data.data.projects,
    }
  );

  const { data: overdueTasksData, isLoading: overdueLoading } = useQuery(
    'overdueTasks',
    () => tasksAPI.getTasks({ overdue: true, limit: 5 }),
    {
      select: (response) => response.data.data.tasks,
    }
  );

  if (statsLoading || tasksLoading || projectsLoading || overdueLoading) {
    return <LoadingSpinner />;
  }

  const stats = statsData || {};
  const recentTasks = recentTasksData || [];
  const recentProjects = projectsData || [];
  const overdueTasks = overdueTasksData || [];

  const getPriorityColor = (priority) => {
    const colors = {
      low: '#4caf50',
      medium: '#ff9800',
      high: '#f44336',
      urgent: '#9c27b0',
    };
    return colors[priority] || '#757575';
  };

  const getStatusColor = (status) => {
    const colors = {
      'todo': '#9e9e9e',
      'in-progress': '#2196f3',
      'review': '#ff9800',
      'completed': '#4caf50',
      'cancelled': '#f44336',
    };
    return colors[status] || '#757575';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <Box mb={6}>
            <Typography
              variant="h3"
              component="h1"
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontWeight: 700,
                mb: 2,
              }}
            >
              Welcome back! 👋
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
              Here's what's happening with your projects today.
            </Typography>
          </Box>
        </motion.div>

        {/* Stats Cards */}
        <Grid container spacing={3} mb={6}>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Tasks"
              value={stats.totalTasks || 0}
              icon={<TaskIcon />}
              color="#6366f1"
              trend="up"
              trendValue={12}
              delay={0}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="In Progress"
              value={stats.inProgressTasks || 0}
              icon={<ScheduleIcon />}
              color="#f59e0b"
              trend="up"
              trendValue={8}
              delay={0.1}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Completed"
              value={stats.completedTasks || 0}
              icon={<CheckCircleIcon />}
              color="#10b981"
              trend="up"
              trendValue={23}
              progress={stats.completionRate || 0}
              delay={0.2}
            />
          </Grid>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Overdue"
              value={stats.overdueTasks || 0}
              icon={<WarningIcon />}
              color="#ef4444"
              trend="down"
              trendValue={-5}
              delay={0.3}
            />
          </Grid>
        </Grid>

        {/* Analytics Section */}
        <Grid container spacing={4} mb={6}>
          <Grid item xs={12} lg={6}>
            <FloatingCard title="Task Distribution" icon={<TrendingUpIcon />} delay={0.35}>
              <Box height={300}>
                {stats.totalTasks > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'To Do', value: Math.max(0, (stats.totalTasks || 0) - (stats.inProgressTasks || 0) - (stats.completedTasks || 0)) },
                          { name: 'In Progress', value: stats.inProgressTasks || 0 },
                          { name: 'Completed', value: stats.completedTasks || 0 }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {[{ name: 'To Do' }, { name: 'In Progress' }, { name: 'Completed' }].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={['#9e9e9e', '#f59e0b', '#10b981'][index % 3]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                    <Typography color="text.secondary">No task data available</Typography>
                  </Box>
                )}
              </Box>
            </FloatingCard>
          </Grid>
          <Grid item xs={12} lg={6}>
            <FloatingCard title="Weekly Activity (Mock)" icon={<TrendingUpIcon />} delay={0.4}>
               <Box height={300}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Mon', tasks: 4 },
                    { name: 'Tue', tasks: 7 },
                    { name: 'Wed', tasks: 3 },
                    { name: 'Thu', tasks: 8 },
                    { name: 'Fri', tasks: 5 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <RechartsTooltip cursor={{fill: 'rgba(99, 102, 241, 0.1)'}} />
                    <Bar dataKey="tasks" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </FloatingCard>
          </Grid>
        </Grid>

        {/* Content Cards */}
        <Grid container spacing={4}>
          {/* Recent Tasks */}
          <Grid item xs={12} lg={6}>
            <FloatingCard
              title="Recent Tasks"
              icon={<TaskIcon />}
              delay={0.4}
            >
              {recentTasks.length === 0 ? (
                <Box textAlign="center" py={4}>
                  <TaskIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="body1" color="text.secondary">
                    No recent tasks
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Create your first task to get started
                  </Typography>
                </Box>
              ) : (
                <List sx={{ p: 0 }}>
                  {recentTasks.map((task, index) => (
                    <motion.div
                      key={task._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <ListItem
                        sx={{
                          p: 2,
                          mb: 1,
                          borderRadius: 2,
                          background: 'rgba(255, 255, 255, 0.5)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateX(8px)',
                            background: 'rgba(255, 255, 255, 0.8)',
                            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                          },
                        }}
                        onClick={() => navigate(`/tasks/${task._id}`)}
                      >
                        <ListItemText
                          primary={
                            <Box display="flex" alignItems="center" gap={1}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {task.title}
                              </Typography>
                              <Chip
                                size="small"
                                label={task.status}
                                sx={{
                                  backgroundColor: getStatusColor(task.status),
                                  color: 'white',
                                  fontSize: '0.7rem',
                                  fontWeight: 500,
                                }}
                              />
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography variant="caption" color="text.secondary">
                                {task.project?.name}
                              </Typography>
                              {task.assignedTo && (
                                <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                                  <Avatar
                                    src={task.assignedTo.avatar}
                                    sx={{ width: 20, height: 20 }}
                                  >
                                    {task.assignedTo.name?.charAt(0)?.toUpperCase()}
                                  </Avatar>
                                  <Typography variant="caption">
                                    {task.assignedTo.name}
                                  </Typography>
                                </Box>
                              )}
                            </Box>
                          }
                        />
                      </ListItem>
                    </motion.div>
                  ))}
                </List>
              )}
            </FloatingCard>
          </Grid>

          {/* Recent Projects */}
          <Grid item xs={12} lg={6}>
            <FloatingCard
              title="Recent Projects"
              icon={<TaskIcon />}
              delay={0.5}
            >
              {recentProjects.length === 0 ? (
                <Box textAlign="center" py={4}>
                  <TaskIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="body1" color="text.secondary">
                    No projects yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Create your first project to get started
                  </Typography>
                </Box>
              ) : (
                <List sx={{ p: 0 }}>
                  {recentProjects.map((project, index) => (
                    <motion.div
                      key={project._id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <ListItem
                        sx={{
                          p: 2,
                          mb: 1,
                          borderRadius: 2,
                          background: 'rgba(255, 255, 255, 0.5)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateX(8px)',
                            background: 'rgba(255, 255, 255, 0.8)',
                            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                          },
                        }}
                        onClick={() => navigate(`/projects/${project._id}`)}
                      >
                        <ListItemText
                          primary={
                            <Box display="flex" alignItems="center" gap={1}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {project.name}
                              </Typography>
                              <Chip
                                size="small"
                                label={project.status}
                                sx={{
                                  backgroundColor: getStatusColor(project.status),
                                  color: 'white',
                                  fontSize: '0.7rem',
                                  fontWeight: 500,
                                }}
                              />
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography variant="caption" color="text.secondary">
                                {project.description || 'No description'}
                              </Typography>
                              <Box display="flex" alignItems="center" gap={2} mt={0.5}>
                                <Typography variant="caption">
                                  {project.members?.length || 0} members
                                </Typography>
                                <Typography variant="caption">
                                  Created {format(new Date(project.createdAt), 'MMM dd')}
                                </Typography>
                              </Box>
                            </Box>
                          }
                        />
                      </ListItem>
                    </motion.div>
                  ))}
                </List>
              )}
            </FloatingCard>
          </Grid>

          {/* Overdue Tasks Alert */}
          {overdueTasks.length > 0 && (
            <Grid item xs={12}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <FloatingCard
                  title="⚠️ Overdue Tasks"
                  icon={<WarningIcon />}
                  delay={0.7}
                >
                  <List sx={{ p: 0 }}>
                    {overdueTasks.map((task, index) => (
                      <motion.div
                        key={task._id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                      >
                        <ListItem
                          sx={{
                            p: 2,
                            mb: 1,
                            borderRadius: 2,
                            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'scale(1.02)',
                              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(239, 68, 68, 0.08) 100%)',
                            },
                          }}
                          onClick={() => navigate(`/tasks/${task._id}`)}
                        >
                          <ListItemText
                            primary={
                              <Box display="flex" alignItems="center" gap={1}>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  {task.title}
                                </Typography>
                                <Chip
                                  size="small"
                                  label={task.priority}
                                  sx={{
                                    backgroundColor: getPriorityColor(task.priority),
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                  }}
                                />
                              </Box>
                            }
                            secondary={
                              <Box>
                                <Typography variant="caption" color="error">
                                  Due: {task.dueDate ? format(new Date(task.dueDate), 'MMM dd, yyyy') : 'No due date'}
                                </Typography>
                                {task.assignedTo && (
                                  <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                                    <Avatar
                                      src={task.assignedTo.avatar}
                                      sx={{ width: 20, height: 20 }}
                                    >
                                      {task.assignedTo.name?.charAt(0)?.toUpperCase()}
                                    </Avatar>
                                    <Typography variant="caption">
                                      {task.assignedTo.name}
                                    </Typography>
                                  </Box>
                                )}
                              </Box>
                            }
                          />
                        </ListItem>
                      </motion.div>
                    ))}
                  </List>
                </FloatingCard>
              </motion.div>
            </Grid>
          )}
        </Grid>
      </motion.div>
    </Container>
  );
};

export default EnhancedDashboard;
