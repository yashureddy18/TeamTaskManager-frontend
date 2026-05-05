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
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { tasksAPI, projectsAPI } from '../../services/api';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { format } from 'date-fns';

const SimpleDashboard = () => {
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

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box mb={4}>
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

      {/* Stats Cards */}
      <Grid container spacing={3} mb={6}>
        <Grid item xs={12} sm={6} lg={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Total Tasks
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    {stats.totalTasks || 0}
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    backgroundColor: '#6366f1',
                    width: 56,
                    height: 56,
                    boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)',
                  }}
                >
                  <TaskIcon />
                </Avatar>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <TrendingUpIcon sx={{ color: '#10b981', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 600 }}>
                  +12%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  from last month
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    In Progress
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    {stats.inProgressTasks || 0}
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    backgroundColor: '#f59e0b',
                    width: 56,
                    height: 56,
                    boxShadow: '0 8px 20px rgba(245, 158, 11, 0.3)',
                  }}
                >
                  <ScheduleIcon />
                </Avatar>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <TrendingUpIcon sx={{ color: '#10b981', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 600 }}>
                  +8%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  from last month
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Completed
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    {stats.completedTasks || 0}
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    backgroundColor: '#10b981',
                    width: 56,
                    height: 56,
                    boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)',
                  }}
                >
                  <CheckCircleIcon />
                </Avatar>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2" color="text.secondary">
                  Progress
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stats.completionRate || 0}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={stats.completionRate || 0}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: '#e2e8f0',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    background: 'linear-gradient(90deg, #10b981 0%, #10b981cc 100%)',
                  },
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Overdue
                  </Typography>
                  <Typography variant="h4" component="div" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    {stats.overdueTasks || 0}
                  </Typography>
                </Box>
                <Avatar
                  sx={{
                    backgroundColor: '#ef4444',
                    width: 56,
                    height: 56,
                    boxShadow: '0 8px 20px rgba(239, 68, 68, 0.3)',
                  }}
                >
                  <WarningIcon />
                </Avatar>
              </Box>
              <Box display="flex" alignItems="center" gap={1}>
                <TrendingUpIcon sx={{ color: '#10b981', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 600 }}>
                  -5%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  from last month
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Content Cards */}
      <Grid container spacing={4}>
        {/* Recent Tasks */}
        <Grid item xs={12} lg={6}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Recent Tasks
              </Typography>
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
                  {recentTasks.map((task) => (
                    <ListItem
                      key={task._id}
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
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Projects */}
        <Grid item xs={12} lg={6}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Recent Projects
              </Typography>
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
                  {recentProjects.map((project) => (
                    <ListItem
                      key={project._id}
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
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default SimpleDashboard;
