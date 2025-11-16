// src/components/InputBar.js
import React, { useState } from 'react'; // We don't need useRef here anymore
import { Box, TextField, IconButton } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import WebcamModal from './WebcamModal'; // 1. Import our new component

const InputBar = ({ onSendMessage, onImageSend }) => {
  const [inputValue, setInputValue] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false); // 2. State to control the modal

  const handleSendClick = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSendClick();
    }
  };

  return (
    <> {/* Use a Fragment to return multiple components */}
      <Box sx={{ p: 2, backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center' }}>
        {/* 3. The camera button now opens the modal */}
        <IconButton color="primary" onClick={() => setIsModalOpen(true)}>
          <CameraAltIcon />
        </IconButton>

        <TextField
          fullWidth
          variant="outlined"
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          sx={{ backgroundColor: 'white', borderRadius: '20px', ml: 1 }}
        />
        <IconButton color="primary" sx={{ ml: 1 }} onClick={handleSendClick}>
          <SendIcon />
        </IconButton>
      </Box>

      {/* 4. Render the modal and pass the necessary functions */}
      <WebcamModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCapture={onImageSend}
      />
    </>
  );
};

export default InputBar;