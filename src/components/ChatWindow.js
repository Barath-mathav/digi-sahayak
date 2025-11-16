// src/components/ChatWindow.js
import React from 'react';
import { Box } from '@mui/material';
import Message from './Message';

// The component now accepts a 'props' object, and we destructure 'messages' from it.
const ChatWindow = ({ messages }) => {
  return (
    <Box sx={{ flexGrow: 1, p: 2, overflowY: 'auto' }}>
      {/* It now maps over the messages passed down from App.js */}
      {messages.map((msg, index) => (
        <Message key={index} sender={msg.sender} text={msg.text} />
      ))}
    </Box>
  );
};

export default ChatWindow;