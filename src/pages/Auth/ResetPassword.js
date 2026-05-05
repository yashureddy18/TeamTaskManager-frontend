import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, CircularProgress } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { token } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setIsLoading(true);
    try {
      await authAPI.resetPassword(token, { password });
      toast.success('Password reset successfully! You can now log in.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reset password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', p: 3 }}>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card sx={{ maxWidth: 400, width: '100%', borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight="bold" textAlign="center" mb={1}>Reset Password</Typography>
            <Typography variant="body2" color="textSecondary" textAlign="center" mb={4}>Enter your new password below.</Typography>
            <form onSubmit={handleSubmit}>
              <TextField fullWidth label="New Password" type="password" variant="outlined" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} sx={{ mb: 2 }} />
              <TextField fullWidth label="Confirm Password" type="password" variant="outlined" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={isLoading} sx={{ mb: 3 }} />
              <Button fullWidth type="submit" variant="contained" size="large" disabled={isLoading} sx={{ py: 1.5, background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', color: '#333', fontWeight: 'bold', '&:hover': { background: 'linear-gradient(135deg, #8fd3f4 0%, #84fab0 100%)' } }}>
                {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Reset Password'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default ResetPassword;
