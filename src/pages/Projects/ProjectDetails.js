import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Avatar,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Fab,
  Tooltip,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  PersonAdd as PersonAddIcon,
  PersonRemove as PersonRemoveIcon,
} from '@mui/icons-material';
import { projectsAPI, usersAPI } from '../../services/api';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [openMemberDialog, setOpenMemberDialog] = useState(false);
  const [memberEmail, setMemberEmail] = useState('');
  const [memberRole, setMemberRole] = useState('developer');

  const { data: projectData, isLoading } = useQuery(
    ['project', id],
    () => projectsAPI.getProject(id),
    {
      enabled: !!id,
      select: (response) => response.data.data.project,
    }
  );

  const { data: tasksData } = useQuery(
    ['projectTasks', id],
    () => projectsAPI.getProjectTasks(id, { limit: 10 }),
    {
      enabled: !!id,
      select: (response) => response.data.data,
    }
  );

  const addMemberMutation = useMutation(
    ({ id, data }) => projectsAPI.addMember(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['project', id]);
        handleCloseMemberDialog();
        toast.success('Member added successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to add member');
      },
    }
  );

  const removeMemberMutation = useMutation(
    ({ id, userId }) => projectsAPI.removeMember(id, userId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['project', id]);
        toast.success('Member removed successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to remove member');
      },
    }
  );

  const handleOpenMemberDialog = () => {
    setOpenMemberDialog(true);
    setMemberEmail('');
    setMemberRole('developer');
  };

  const handleCloseMemberDialog = () => {
    setOpenMemberDialog(false);
    setMemberEmail('');
    setMemberRole('developer');
  };

  const handleAddMember = () => {
    if (!memberEmail) {
      toast.error('Please enter an email address');
      return;
    }
    addMemberMutation.mutate({
      id,
      data: { email: memberEmail, role: memberRole },
    });
  };

  const handleRemoveMember = (userId) => {
    if (window.confirm('Are you sure you want to remove this member?')) {
      removeMemberMutation.mutate({ id, userId });
    }
  };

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
      planning: '#9e9e9e',
      'in-progress': '#2196f3',
      testing: '#ff9800',
      completed: '#4caf50',
      'on-hold': '#f44336',
    };
    return colors[status] || '#757575';
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const project = projectData;
  const { tasks } = tasksData || { tasks: [] };

  if (!project) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h6" color="textSecondary">
          Project not found
        </Typography>
        <Button onClick={() => navigate('/projects')} sx={{ mt: 2 }}>
          Back to Projects
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={2} mb={3}>
        <IconButton onClick={() => navigate('/projects')}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4">{project.name}</Typography>
        <Chip
          label={project.status}
          sx={{
            backgroundColor: getStatusColor(project.status),
            color: 'white',
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {/* Project Details */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Project Overview
              </Typography>
              <Typography variant="body1" paragraph>
                {project.description || 'No description available'}
              </Typography>
              
              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={12} sm={6}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <ScheduleIcon color="action" />
                    <Typography variant="body2">
                      Started: {format(new Date(project.startDate), 'MMM dd, yyyy')}
                    </Typography>
                  </Box>
                </Grid>
                {project.endDate && (
                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <ScheduleIcon color="action" />
                      <Typography variant="body2">
                        Due: {format(new Date(project.endDate), 'MMM dd, yyyy')}
                      </Typography>
                    </Box>
                  </Grid>
                )}
                <Grid item xs={12} sm={6}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <AssignmentIcon color="action" />
                    <Typography variant="body2">
                      {tasks.length} tasks
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Chip
                    label={project.priority}
                    size="small"
                    sx={{
                      backgroundColor: getPriorityColor(project.priority),
                      color: 'white',
                    }}
                  />
                </Grid>
              </Grid>

              {project.tags && project.tags.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    Tags:
                  </Typography>
                  <Box display="flex" gap={1} flexWrap="wrap">
                    {project.tags.map((tag, index) => (
                      <Chip key={index} label={tag} size="small" variant="outlined" />
                    ))}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Recent Tasks */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Recent Tasks</Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => navigate(`/tasks?project=${project._id}`)}
                >
                  View All Tasks
                </Button>
              </Box>
              
              {tasks.length === 0 ? (
                <Typography variant="body2" color="textSecondary" textAlign="center" py={4}>
                  No tasks yet. Create your first task to get started.
                </Typography>
              ) : (
                <List>
                  {tasks.slice(0, 5).map((task) => (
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
                              {task.assignedTo ? `Assigned to ${task.assignedTo.name}` : 'Unassigned'}
                            </Typography>
                            {task.dueDate && (
                              <Typography variant="caption" display="block" color="textSecondary">
                                Due: {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                              </Typography>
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

        {/* Team Members */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Team Members</Typography>
                <Tooltip title="Add Member">
                  <IconButton onClick={handleOpenMemberDialog}>
                    <PersonAddIcon />
                  </IconButton>
                </Tooltip>
              </Box>

              <List>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar src={project.owner?.avatar}>
                      {project.owner?.name?.charAt(0)?.toUpperCase()}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={project.owner?.name}
                    secondary="Owner"
                  />
                </ListItem>
                <Divider />
                {project.members?.map((member) => (
                  <ListItem key={member.user._id}>
                    <ListItemAvatar>
                      <Avatar src={member.user.avatar}>
                        {member.user.name?.charAt(0)?.toUpperCase()}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={member.user.name}
                      secondary={member.role}
                    />
                    <IconButton
                      size="small"
                      onClick={() => handleRemoveMember(member.user._id)}
                    >
                      <PersonRemoveIcon />
                    </IconButton>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add Member Dialog */}
      <Dialog open={openMemberDialog} onClose={handleCloseMemberDialog}>
        <DialogTitle>Add Team Member</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Email Address"
            type="email"
            fullWidth
            variant="outlined"
            value={memberEmail}
            onChange={(e) => setMemberEmail(e.target.value)}
          />
          <TextField
            margin="dense"
            label="Role"
            select
            fullWidth
            variant="outlined"
            value={memberRole}
            onChange={(e) => setMemberRole(e.target.value)}
            sx={{ mt: 2 }}
          >
            <MenuItem value="lead">Lead</MenuItem>
            <MenuItem value="developer">Developer</MenuItem>
            <MenuItem value="designer">Designer</MenuItem>
            <MenuItem value="tester">Tester</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseMemberDialog}>Cancel</Button>
          <Button
            onClick={handleAddMember}
            variant="contained"
            disabled={addMemberMutation.isLoading}
          >
            Add Member
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProjectDetails;
