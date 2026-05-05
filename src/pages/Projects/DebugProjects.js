import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

const DebugProjects = () => {
  const [showDialog, setShowDialog] = useState(false);

  const handleOpenDialog = () => {
    console.log('Opening dialog...');
    setShowDialog(true);
  };

  return (
    <Box>
      <Typography variant="h4" mb={3}>
        Projects (Debug Version)
      </Typography>
      
      {/* Test Button */}
      <Box mb={3}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={handleOpenDialog}
          sx={{ mr: 2 }}
        >
          New Project (Debug)
        </Button>
        
        <Button
          variant="outlined"
          onClick={() => console.log('Test button clicked')}
        >
          Test Console
        </Button>
      </Box>

      {/* Debug Info */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Debug Information:
          </Typography>
          <Typography variant="body2">
            • If you can see this text, the component is rendering<br/>
            • The buttons above should be clickable<br/>
            • Check browser console for error messages<br/>
            • Open browser dev tools (F12) and check Console tab
          </Typography>
        </CardContent>
      </Card>

      {/* Empty State */}
      <Card sx={{ mt: 3 }}>
        <CardContent sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="textSecondary" gutterBottom>
            No projects yet
          </Typography>
          <Typography variant="body2" color="textSecondary" mb={2}>
            Create your first project to get started with task management
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenDialog}
          >
            Create Project
          </Button>
        </CardContent>
      </Card>

      {/* Debug Dialog */}
      {showDialog && (
        <Card sx={{ mt: 3, p: 2 }}>
          <Typography variant="h6">
            Dialog would appear here! ✅
          </Typography>
          <Button onClick={() => setShowDialog(false)}>
            Close Debug Dialog
          </Button>
        </Card>
      )}
    </Box>
  );
};

export default DebugProjects;
