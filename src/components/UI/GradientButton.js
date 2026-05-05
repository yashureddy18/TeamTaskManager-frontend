import React from 'react';
import { Button, Box } from '@mui/material';

const GradientButton = ({ 
  children, 
  gradient = 'primary', 
  variant = 'contained',
  size = 'medium',
  sx = {},
  ...props 
}) => {
  const gradients = {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    success: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    warning: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    error: 'linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%)',
    info: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  };

  return (
    <Button
      variant={variant}
      size={size}
      sx={{
        background: variant === 'contained' ? gradients[gradient] : 'transparent',
        color: variant === 'contained' ? 'white' : 'inherit',
        border: variant === 'outlined' ? `2px solid ${gradients[gradient].split(',')[0].replace('linear-gradient(135deg, ', '')}` : 'none',
        borderRadius: '12px',
        fontWeight: 600,
        padding: '12px 32px',
        textTransform: 'none',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
          transition: 'left 0.5s',
        },
        '&:hover': {
          transform: 'translateY(-3px) scale(1.05)',
          boxShadow: '0 15px 35px rgba(0, 0, 0, 0.2)',
          '&::before': {
            left: '100%',
          },
        },
        '&:active': {
          transform: 'translateY(-1px) scale(1.02)',
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default GradientButton;
