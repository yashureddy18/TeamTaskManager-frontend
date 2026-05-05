import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, CircularProgress } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    setIsLoading(true);
    try {
      const response = await authAPI.forgotPassword({ email });
      // In a real app, an email is sent. Here we mock it by navigating straight to the reset page with the token.
      toast.success('Reset link generated!');
      const token = response.data.data.resetToken;
      navigate(`/reset-password/${token}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate reset link');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', p: 3 }}>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card sx={{ maxWidth: 400, width: '100%', borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight="bold" textAlign="center" mb={1}>Forgot Password</Typography>
            <Typography variant="body2" color="textSecondary" textAlign="center" mb={4}>Enter your email address to reset your password.</Typography>
            <form onSubmit={handleSubmit}>
              <TextField fullWidth label="Email Address" type="email" variant="outlined" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading} sx={{ mb: 3 }} />
              <Button fullWidth type="submit" variant="contained" size="large" disabled={isLoading} sx={{ mb: 3, py: 1.5, background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', '&:hover': { background: 'linear-gradient(135deg, #fda085 0%, #f6d365 100%)' } }}>
                {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Send Reset Link'}
              </Button>
              <Box textAlign="center">
                <Typography variant="body2" color="textSecondary">
                  Remember your password? <Link to="/login" style={{ color: '#fda085', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
                </Typography>
              </Box>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default ForgotPassword;
