import React from 'react';
import { Box, Typography, Avatar, LinearProgress } from '@mui/material';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minimize } from '@mui/icons-material';

const StatCard = ({ 
  title, 
  value, 
  subtitle, 
  icon, 
  color = '#6366f1',
  trend = 'up',
  trendValue,
  progress,
  delay = 0 
}) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp sx={{ color: '#10b981', fontSize: 20 }} />;
      case 'down':
        return <TrendingDown sx={{ color: '#ef4444', fontSize: 20 }} />;
      default:
        return <Minimize sx={{ color: '#64748b', fontSize: 20 }} />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return '#10b981';
      case 'down':
        return '#ef4444';
      default:
        return '#64748b';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
    >
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: 3,
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: `linear-gradient(90deg, ${color} 0%, ${color}88 100%)`,
          },
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
          },
        }}
      >
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 700, color: '#1e293b' }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Avatar
            sx={{
              backgroundColor: color,
              width: 56,
              height: 56,
              boxShadow: `0 8px 20px ${color}33`,
            }}
          >
            {icon}
          </Avatar>
        </Box>

        {trendValue !== undefined && (
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            {getTrendIcon()}
            <Typography variant="body2" sx={{ color: getTrendColor(), fontWeight: 600 }}>
              {trendValue > 0 ? '+' : ''}{trendValue}%
            </Typography>
            <Typography variant="body2" color="text.secondary">
              from last month
            </Typography>
          </Box>
        )}

        {progress !== undefined && (
          <Box>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography variant="body2" color="text.secondary">
                Progress
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {progress}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 8,
                borderRadius: 4,
                backgroundColor: '#e2e8f0',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 4,
                  background: `linear-gradient(90deg, ${color} 0%, ${color}cc 100%)`,
                },
              }}
            />
          </Box>
        )}
      </Box>
    </motion.div>
  );
};

export default StatCard;
