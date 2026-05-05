import React from 'react';
import { Card, CardContent, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const FloatingCard = ({ 
  children, 
  title, 
  icon, 
  delay = 0,
  sx = {},
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        scale: 1.05,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
    >
      <Card
        sx={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '24px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-50%',
            left: '-50%',
            width: '200%',
            height: '200%',
            background: 'linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
            transform: 'rotate(45deg)',
            transition: 'all 0.6s',
            opacity: 0,
          },
          '&:hover': {
            transform: 'translateY(-10px) rotateX(5deg)',
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.15)',
            '&::before': {
              opacity: 1,
              animation: 'shimmer 0.6s ease-in-out',
            },
          },
          ...sx,
        }}
        {...props}
      >
        <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
          {title && (
            <Box display="flex" alignItems="center" gap={2} mb={3}>
              {icon && (
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '24px',
                  }}
                >
                  {icon}
                </Box>
              )}
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1e293b' }}>
                {title}
              </Typography>
            </Box>
          )}
          {children}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default FloatingCard;
