import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <CodeIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Code Submission Platform
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/dashboard">
            Dashboard
          </Button>
          <Button color="inherit" component={Link} to="/submit">
            Submit Code
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;