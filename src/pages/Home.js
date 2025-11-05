import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 8, textAlign: 'center' }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Welcome to Code Submission Platform
      </Typography>
      <Typography variant="h5" color="textSecondary" paragraph>
        A platform for submitting and viewing code submissions
      </Typography>
      <Box mt={4} display="flex" justifyContent="center" gap={2}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          component={Link}
          to="/submit"
        >
          Submit Code
        </Button>
        <Button
          variant="outlined"
          color="primary"
          size="large"
          component={Link}
          to="/dashboard"
        >
          View Submissions
        </Button>
      </Box>
    </Container>
  );
};

export default Home;