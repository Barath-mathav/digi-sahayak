// src/components/Message.js
import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

// 1. The component now also accepts an 'image' prop
const Message = ({ text, sender, image }) => {
  const isUser = sender === 'user';

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        mb: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: image ? 0.5 : 2, // Less padding for images
          backgroundColor: isUser ? '#dcf8c6' : 'white',
          maxWidth: '70%',
          borderRadius: '10px',
          overflow: 'hidden' // Important for rounded image corners
        }}
      >
        {/* 2. Conditional Rendering: show image if it exists, otherwise show text */}
        {image ? (
          <img src={image} alt="user upload" style={{ width: '100%', display: 'block' }} />
        ) : (
          <Typography variant="body1">{text}</Typography>
        )}
      </Paper>
    </Box>
  );
};

export default Message;