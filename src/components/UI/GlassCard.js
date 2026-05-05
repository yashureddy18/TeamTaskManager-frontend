import React from 'react';
import { Card, CardContent, Box } from '@mui/material';

const GlassCard = ({ children, sx = {}, ...props }) => {
  return (
    <Card
      sx={{
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '20px',
        boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-8px) scale(1.02)',
          boxShadow: '0 20px 40px rgba(31, 38, 135, 0.2)',
          background: 'rgba(255, 255, 255, 0.95)',
        },
        ...sx,
      }}
      {...props}
    >
      <CardContent sx={{ p: 3 }}>
        {children}
      </CardContent>
    </Card>
  );
};

export default GlassCard;
