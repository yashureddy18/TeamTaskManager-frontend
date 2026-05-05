import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from 'react-query';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Avatar,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Edit as EditIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { authAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [showAvatarPreview, setShowAvatarPreview] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      avatar: user?.avatar || '',
    },
  });

  const watchedAvatar = watch('avatar');

  const updateProfileMutation = useMutation(authAPI.updateProfile, {
    onSuccess: (response) => {
      const updatedUser = response.data.data.user;
      updateUser(updatedUser);
      queryClient.invalidateQueries('profile');
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    },
  });

  const onSubmit = (data) => {
    updateProfileMutation.mutate(data);
  };

  const handleEdit = () => {
    setIsEditing(true);
    reset({
      name: user?.name || '',
      email: user?.email || '',
      avatar: user?.avatar || '',
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    reset({
      name: user?.name || '',
      email: user?.email || '',
      avatar: user?.avatar || '',
    });
  };

  const handleAvatarChange = (value) => {
    setShowAvatarPreview(!!value);
  };

  React.useEffect(() => {
    handleAvatarChange(watchedAvatar);
  }, [watchedAvatar]);

  if (!user) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h6" color="textSecondary">
          Unable to load profile
        </Typography>
      </Box>
    );
  }

  return (
    <Box maxWidth="600px" mx="auto">
      <Typography variant="h4" gutterBottom>
        Profile
      </Typography>

      <Card>
        <CardContent sx={{ p: 4 }}>
          {/* Avatar Section */}
          <Box display="flex" justifyContent="center" mb={4}>
            <Box position="relative">
              <Avatar
                src={showAvatarPreview && watchedAvatar ? watchedAvatar : user.avatar}
                alt={user.name}
                sx={{
                  width: 120,
                  height: 120,
                  fontSize: '3rem',
                  border: '3px solid',
                  borderColor: 'primary.main',
                }}
              >
                {user.name?.charAt(0)?.toUpperCase()}
              </Avatar>
              {isEditing && (
                <IconButton
                  sx={{
                    position: 'absolute',
                    bottom: -8,
                    right: -8,
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                  }}
                >
                  <EditIcon />
                </IconButton>
              )}
            </Box>
          </Box>

          {/* User Info */}
          {!isEditing ? (
            <Box>
              <Box mb={3}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Full Name
                </Typography>
                <Typography variant="h6">{user.name}</Typography>
              </Box>

              <Box mb={3}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Email Address
                </Typography>
                <Typography variant="h6">{user.email}</Typography>
              </Box>

              <Box mb={3}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Role
                </Typography>
                <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
                  {user.role}
                </Typography>
              </Box>

              <Box mb={3}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Member Since
                </Typography>
                <Typography variant="h6">
                  {format(new Date(user.createdAt), 'MMMM dd, yyyy')}
                </Typography>
              </Box>

              <Button
                variant="contained"
                startIcon={<EditIcon />}
                onClick={handleEdit}
                fullWidth
              >
                Edit Profile
              </Button>
            </Box>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)}>
              <TextField
                fullWidth
                label="Full Name"
                margin="normal"
                {...register('name', {
                  required: 'Name is required',
                  minLength: {
                    value: 2,
                    message: 'Name must be at least 2 characters',
                  },
                  maxLength: {
                    value: 50,
                    message: 'Name cannot exceed 50 characters',
                  },
                })}
                error={!!errors.name}
                helperText={errors.name?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Email Address"
                type="email"
                margin="normal"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                })}
                error={!!errors.email}
                helperText={errors.email?.message}
                disabled // Email should not be editable
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Avatar URL"
                margin="normal"
                {...register('avatar', {
                  pattern: {
                    value: /^https?:\/\/.+\..+/,
                    message: 'Please enter a valid URL',
                  },
                })}
                error={!!errors.avatar}
                helperText={errors.avatar?.message || 'Enter a URL for your profile picture'}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
              />

              {watchedAvatar && (
                <Box mt={2} mb={2}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    Avatar Preview:
                  </Typography>
                  <Box display="flex" justifyContent="center">
                    <Avatar
                      src={watchedAvatar}
                      alt="Avatar preview"
                      sx={{ width: 80, height: 80 }}
                    >
                      {user.name?.charAt(0)?.toUpperCase()}
                    </Avatar>
                  </Box>
                </Box>
              )}

              <Alert severity="info" sx={{ mb: 3 }}>
                Note: Email address cannot be changed. Contact administrator if you need to update it.
              </Alert>

              <Box display="flex" gap={2}>
                <Button
                  variant="outlined"
                  onClick={handleCancel}
                  disabled={updateProfileMutation.isLoading}
                  fullWidth
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveIcon />}
                  disabled={updateProfileMutation.isLoading}
                  fullWidth
                >
                  {updateProfileMutation.isLoading ? 'Saving...' : 'Save Changes'}
                </Button>
              </Box>
            </form>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Profile;
