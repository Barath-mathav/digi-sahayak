// src/components/WebcamModal.js
import React, { useRef, useEffect, useCallback } from 'react';
import { Modal, Box, Button } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const WebcamModal = ({ open, onClose, onCapture }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Function to start the webcam stream
  const startStream = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing webcam: ", err);
      onClose(); // Close modal if webcam access is denied
    }
  }, [onClose]);

  // Function to stop the webcam stream
  const stopStream = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  // useEffect to manage the stream when the modal opens/closes
  useEffect(() => {
    if (open) {
      startStream();
    } else {
      stopStream();
    }
    // Cleanup function to stop the stream if the component unmounts
    return () => stopStream();
  }, [open, startStream, stopStream]);

  // Function to capture the photo
  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      // Draw the current video frame onto the canvas
      const context = canvas.getContext('2d');
      context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      // Get the image data from the canvas
      const imageDataUrl = canvas.toDataURL('image/jpeg');
      // Pass the image data to the parent component
      onCapture(imageDataUrl);
      onClose(); // Close the modal after capture
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="webcam-modal-title"
    >
      <Box sx={style}>
        <h2 id="webcam-modal-title">Live Camera</h2>
        <video ref={videoRef} autoPlay playsInline style={{ width: '100%', marginBottom: '16px' }} />
        <Button variant="contained" onClick={handleCapture}>Capture Photo</Button>
        {/* Hidden canvas used for capturing the frame */}
        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </Box>
    </Modal>
  );
};

export default WebcamModal;