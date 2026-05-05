import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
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
  Grid,
  Paper,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Comment as CommentIcon,
  Person as PersonIcon,
  Schedule as ScheduleIcon,
  Assignment as AssignmentIcon,
  Timer as TimerIcon,
} from '@mui/icons-material';
import { tasksAPI } from '../../services/api';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { useAuth } from '../../contexts/AuthContext';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [openCommentDialog, setOpenCommentDialog] = useState(false);
  const [commentText, setCommentText] = useState('');

  const { data: taskData, isLoading } = useQuery(
    ['task', id],
    () => tasksAPI.getTask(id),
    {
      enabled: !!id,
      select: (response) => response.data.data.task,
    }
  );

  const addCommentMutation = useMutation(
    ({ id, data }) => tasksAPI.addComment(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['task', id]);
        handleCloseCommentDialog();
        toast.success('Comment added successfully!');
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to add comment');
      },
    }
  );

  const handleOpenCommentDialog = () => {
    setOpenCommentDialog(true);
    setCommentText('');
  };

  const handleCloseCommentDialog = () => {
    setOpenCommentDialog(false);
    setCommentText('');
  };

  const handleAddComment = () => {
    if (!commentText.trim()) {
      toast.error('Please enter a comment');
      return;
    }
    addCommentMutation.mutate({
      id,
      data: { text: commentText },
    });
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
      'todo': '#9e9e9e',
      'in-progress': '#2196f3',
      'review': '#ff9800',
      'completed': '#4caf50',
      'cancelled': '#f44336',
    };
    return colors[status] || '#757575';
  };

  const getTypeColor = (type) => {
    const colors = {
      'feature': '#2196f3',
      'bug': '#f44336',
      'improvement': '#ff9800',
      'documentation': '#9c27b0',
      'testing': '#4caf50',
    };
    return colors[type] || '#757575';
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const task = taskData;

  if (!task) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h6" color="textSecondary">
          Task not found
        </Typography>
        <Button onClick={() => navigate('/tasks')} sx={{ mt: 2 }}>
          Back to Tasks
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={2} mb={3}>
        <IconButton onClick={() => navigate('/tasks')}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4">{task.title}</Typography>
        <Chip
          label={task.status}
          sx={{
            backgroundColor: getStatusColor(task.status),
            color: 'white',
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {/* Task Details */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Task Details
              </Typography>
              
              <Typography variant="body1" paragraph>
                {task.description || 'No description available'}
              </Typography>

              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={12} sm={6}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <AssignmentIcon color="action" />
                    <Typography variant="body2">
                      Project: {task.project?.name}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <PersonIcon color="action" />
                    <Typography variant="body2">
                      Created by: {task.createdBy?.name}
                    </Typography>
                  </Box>
                </Grid>
                {task.assignedTo && (
                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <PersonIcon color="action" />
                      <Typography variant="body2">
                        Assigned to: {task.assignedTo?.name}
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {task.dueDate && (
                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <ScheduleIcon color="action" />
                      <Typography variant="body2">
                        Due: {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {task.estimatedHours && (
                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <TimerIcon color="action" />
                      <Typography variant="body2">
                        Estimated: {task.estimatedHours}h
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {task.actualHours && (
                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <TimerIcon color="action" />
                      <Typography variant="body2">
                        Actual: {task.actualHours}h
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {task.completedAt && (
                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <ScheduleIcon color="action" />
                      <Typography variant="body2">
                        Completed: {format(new Date(task.completedAt), 'MMM dd, yyyy')}
                      </Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>

              <Box display="flex" gap={1} mt={3} flexWrap="wrap">
                <Chip
                  label={task.priority}
                  size="small"
                  sx={{
                    backgroundColor: getPriorityColor(task.priority),
                    color: 'white',
                  }}
                />
                <Chip
                  label={task.type}
                  size="small"
                  sx={{
                    backgroundColor: getTypeColor(task.type),
                    color: 'white',
                  }}
                />
              </Box>

              {task.tags && task.tags.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    Tags:
                  </Typography>
                  <Box display="flex" gap={1} flexWrap="wrap">
                    {task.tags.map((tag, index) => (
                      <Chip key={index} label={tag} size="small" variant="outlined" />
                    ))}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Comments */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Comments</Typography>
                <Button
                  variant="outlined"
                  startIcon={<CommentIcon />}
                  onClick={handleOpenCommentDialog}
                >
                  Add Comment
                </Button>
              </Box>

              {task.comments?.length === 0 ? (
                <Typography variant="body2" color="textSecondary" textAlign="center" py={4}>
                  No comments yet. Be the first to comment!
                </Typography>
              ) : (
                <List>
                  {task.comments.map((comment, index) => (
                    <ListItem key={index} alignItems="flex-start">
                      <ListItemAvatar>
                        <Avatar src={comment.user?.avatar}>
                          {comment.user?.name?.charAt(0)?.toUpperCase()}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="subtitle2">
                              {comment.user?.name}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              {format(new Date(comment.createdAt), 'MMM dd, yyyy HH:mm')}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Typography variant="body2" sx={{ mt: 1 }}>
                            {comment.text}
                          </Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Task Info Sidebar */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Task Information
              </Typography>
              
              <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Status
                </Typography>
                <Chip
                  label={task.status}
                  sx={{
                    backgroundColor: getStatusColor(task.status),
                    color: 'white',
                  }}
                />
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Priority
                </Typography>
                <Chip
                  label={task.priority}
                  sx={{
                    backgroundColor: getPriorityColor(task.priority),
                    color: 'white',
                  }}
                />
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Type
                </Typography>
                <Chip
                  label={task.type}
                  sx={{
                    backgroundColor: getTypeColor(task.type),
                    color: 'white',
                  }}
                />
              </Paper>

              {task.assignedTo && (
                <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    Assigned To
                  </Typography>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Avatar
                      src={task.assignedTo.avatar}
                      sx={{ width: 24, height: 24 }}
                    >
                      {task.assignedTo.name?.charAt(0)?.toUpperCase()}
                    </Avatar>
                    <Typography variant="body2">
                      {task.assignedTo.name}
                    </Typography>
                  </Box>
                </Paper>
              )}

              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Created
                </Typography>
                <Typography variant="body2">
                  {format(new Date(task.createdAt), 'MMM dd, yyyy')}
                </Typography>
              </Paper>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add Comment Dialog */}
      <Dialog open={openCommentDialog} onClose={handleCloseCommentDialog}>
        <DialogTitle>Add Comment</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Comment"
            type="text"
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Enter your comment..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCommentDialog}>Cancel</Button>
          <Button
            onClick={handleAddComment}
            variant="contained"
            disabled={addCommentMutation.isLoading}
          >
            Add Comment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TaskDetails;
