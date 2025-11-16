// src/App.js

import React, { useState, useEffect } from 'react';
import { Box, CssBaseline } from '@mui/material';
import ChatWindow from './components/ChatWindow';
import InputBar from './components/InputBar';
import { analyzeText } from './utils/guardian';
import { searchLocalData } from './utils/guide';
import { loadModel as loadQnAModel, answerQuestion } from './utils/educator';
import { loadVisionModel, classifyImage } from './utils/vision';

function App() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Welcome to DigiSahayak! AI modules are initializing...' }
  ]);

  useEffect(() => {
    const initializeAI = async () => {
      await loadQnAModel();
      await loadVisionModel();
      setMessages(prev => [{...prev[0], text: 'Welcome to DigiSahayak! AI modules are ready. Ask a question or use the camera.'}]);
    };
    initializeAI();
  }, []); // The empty array [] means this effect runs only once

  const handleSendMessage = async (userMessage) => {
    const newUserMessage = { sender: 'user', text: userMessage };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);

    let botReplyText;
    const analysisResult = analyzeText(userMessage);
    if (analysisResult.isSuspicious) {
      botReplyText = `⚠️ ALERT! ${analysisResult.warning}`;
    } else {
      const guideResult = await searchLocalData(userMessage);
      if (guideResult) {
        botReplyText = guideResult;
      } else {
        const aiAnswer = await answerQuestion(userMessage);
        if (aiAnswer) {
          botReplyText = `🤖 AI Tutor: ${aiAnswer}`;
        } else {
          botReplyText = "I can help with cybersecurity, local info, and questions about ISRO. How can I assist you?";
        }
      }
    }
    const newBotMessage = { sender: 'bot', text: botReplyText };
    setTimeout(() => {
      setMessages(prevMessages => [...prevMessages, newBotMessage]);
    }, 1000);
  };

  // --- THIS IS THE UPDATED FUNCTION ---
  // It now correctly handles the string-based image data from the webcam modal.
  const handleImageSend = (imageData) => {
    let imageUrl;

    // This check makes our function more robust
    if (typeof imageData === 'string') {
      // This is a data URL from the webcam
      imageUrl = imageData;
    } else {
      // This is a File object (for potential future use, e.g., drag-and-drop)
      imageUrl = URL.createObjectURL(imageData);
    }

    const newUserMessage = { sender: 'user', image: imageUrl };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);

    const imageElement = document.createElement('img');
    imageElement.src = imageUrl;
    imageElement.onload = async () => {
      const classification = await classifyImage(imageElement);
      const newBotMessage = { sender: 'bot', text: `📸 Vision AI: ${classification}` };
      setTimeout(() => {
        setMessages(prevMessages => [...prevMessages, newBotMessage]);
      }, 1000);
    };
  };

  return (
    <Box sx={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#e5ddd5'
    }}>
      <CssBaseline />
      <ChatWindow messages={messages} />
      {/* This now passes the updated image handler to the InputBar */}
      <InputBar onSendMessage={handleSendMessage} onImageSend={handleImageSend} />
    </Box>
  );
}

export default App;