import React from 'react';
import { useQuery } from 'react-query';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Assignment as TaskIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
  Person as PersonIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { tasksAPI, projectsAPI } from '../../services/api';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { format } from 'date-fns';

const StatCard = ({ title, value, icon, color, subtitle }) => (
  <Card>
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography color="textSecondary" gutterBottom variant="overline">
            {title}
          </Typography>
          <Typography variant="h4" component="div">
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="textSecondary">
              {subtitle}
            </Typography>
          )}
        </Box>
        <Avatar
          sx={{
            backgroundColor: color,
            width: 56,
            height: 56,
          }}
        >
          {icon}
        </Avatar>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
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
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
        Welcome back! Here's an overview of your projects and tasks.
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Tasks"
            value={stats.totalTasks || 0}
            icon={<TaskIcon />}
            color="#1976d2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="In Progress"
            value={stats.inProgressTasks || 0}
            icon={<ScheduleIcon />}
            color="#ff9800"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Completed"
            value={stats.completedTasks || 0}
            icon={<TrendingUpIcon />}
            color="#4caf50"
            subtitle={`${stats.completionRate || 0}% completion rate`}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Overdue"
            value={stats.overdueTasks || 0}
            icon={<WarningIcon />}
            color="#f44336"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Tasks */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Recent Tasks</Typography>
                <Tooltip title="View all tasks">
                  <IconButton onClick={() => navigate('/tasks')}>
                    <ArrowForwardIcon />
                  </IconButton>
                </Tooltip>
              </Box>
              <List>
                {recentTasks.length === 0 ? (
                  <ListItem>
                    <ListItemText
                      primary="No recent tasks"
                      secondary="Create your first task to get started"
                    />
                  </ListItem>
                ) : (
                  recentTasks.map((task) => (
                    <ListItem key={task._id} divider>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              {task.title}
                            </Typography>
                            <Chip
                              size="small"
                              label={task.status}
                              sx={{
                                backgroundColor: getStatusColor(task.status),
                                color: 'white',
                                fontSize: '0.7rem',
                              }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="caption" color="textSecondary">
                              {task.project?.name}
                            </Typography>
                            {task.assignedTo && (
                              <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                                <PersonIcon fontSize="small" />
                                <Typography variant="caption">
                                  {task.assignedTo.name}
                                </Typography>
                              </Box>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>
                  ))
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Projects */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Recent Projects</Typography>
                <Tooltip title="View all projects">
                  <IconButton onClick={() => navigate('/projects')}>
                    <ArrowForwardIcon />
                  </IconButton>
                </Tooltip>
              </Box>
              <List>
                {recentProjects.length === 0 ? (
                  <ListItem>
                    <ListItemText
                      primary="No projects yet"
                      secondary="Create your first project to get started"
                    />
                  </ListItem>
                ) : (
                  recentProjects.map((project) => (
                    <ListItem key={project._id} divider>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              {project.name}
                            </Typography>
                            <Chip
                              size="small"
                              label={project.status}
                              sx={{
                                backgroundColor: getStatusColor(project.status),
                                color: 'white',
                                fontSize: '0.7rem',
                              }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="caption" color="textSecondary">
                              {project.description}
                            </Typography>
                            <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                              <Typography variant="caption">
                                {project.members?.length || 0} members
                              </Typography>
                              <Typography variant="caption">•</Typography>
                              <Typography variant="caption">
                                Created {format(new Date(project.createdAt), 'MMM dd, yyyy')}
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Overdue Tasks */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" color="error">
                  Overdue Tasks
                </Typography>
                <Tooltip title="View all overdue tasks">
                  <IconButton onClick={() => navigate('/tasks?overdue=true')}>
                    <ArrowForwardIcon />
                  </IconButton>
                </Tooltip>
              </Box>
              <List>
                {overdueTasks.length === 0 ? (
                  <ListItem>
                    <ListItemText
                      primary="No overdue tasks"
                      secondary="Great job! All tasks are on track."
                    />
                  </ListItem>
                ) : (
                  overdueTasks.map((task) => (
                    <ListItem key={task._id} divider>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              {task.title}
                            </Typography>
                            <Chip
                              size="small"
                              label={task.priority}
                              sx={{
                                backgroundColor: getPriorityColor(task.priority),
                                color: 'white',
                                fontSize: '0.7rem',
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
                                <PersonIcon fontSize="small" />
                                <Typography variant="caption">
                                  {task.assignedTo.name}
                                </Typography>
                              </Box>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>
                  ))
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
