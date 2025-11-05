import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Chip,
  Divider,
  CircularProgress,
} from '@mui/material';
import Editor from '@monaco-editor/react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const ViewSubmission = () => {
  const { id } = useParams();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const docRef = doc(db, 'submissions', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setSubmission({ id: docSnap.id, ...docSnap.data() });
        } else {
          setError('No such submission found.');
        }
      } catch (err) {
        console.error('Error fetching submission:', err);
        setError('Failed to load submission. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchSubmission();
  }, [id]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !submission) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography variant="h6" color="error" gutterBottom>
          {error || 'Submission not found.'}
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate(-1)}
          startIcon={<ArrowBackIcon />}
        >
          Go Back
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        Back to Dashboard
      </Button>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h4">{submission.title}</Typography>
          <Chip
            label={submission.language || 'Unknown'}
            color="primary"
            variant="outlined"
          />
        </Box>

        <Typography color="textSecondary" gutterBottom>
          Submitted on: {submission.createdAt
            ? new Date(submission.createdAt.toDate()).toLocaleString()
            : 'Unknown date'}
        </Typography>

        <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
          Description:
        </Typography>
        <Typography paragraph>
          {submission.description || 'No description provided.'}
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" sx={{ mb: 1 }}>
          Code:
        </Typography>
        <Box
          sx={{
            height: 500,
            border: '1px solid #ddd',
            borderRadius: 1,
            overflow: 'hidden',
          }}
        >
          <Editor
            height="100%"
            language={submission.language || 'javascript'}
            value={submission.code || '// No code available'}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              fontSize: 14,
              wordWrap: 'on',
            }}
          />
        </Box>
      </Paper>
    </Container>
  );
};

export default ViewSubmission;