// src/utils/vision.js
import * as mobilenet from '@tensorflow-models/mobilenet';

// This variable will hold our loaded vision model
let model = null;

// This function loads the AI model. It only needs to run once.
export const loadVisionModel = async () => {
  if (model) {
    console.log("Vision model is already loaded.");
    return;
  }
  try {
    console.log("Loading vision model...");
    model = await mobilenet.load();
    console.log("Vision model loaded successfully!");
  } catch (error) {
    console.error("Failed to load the vision model:", error);
  }
};

// This function takes an image element and identifies what's in it
export const classifyImage = async (imageElement) => {
  if (!model) {
    console.log("Vision model is not loaded yet.");
    return "The Vision AI is still initializing. Please try again in a moment.";
  }
  try {
    const predictions = await model.classify(imageElement);
    console.log("Image predictions:", predictions);

    if (predictions && predictions.length > 0) {
      // Return a user-friendly description of the top prediction
      const topPrediction = predictions[0];
      const confidence = Math.round(topPrediction.probability * 100);
      return `This looks like a "${topPrediction.className}". I am ${confidence}% sure.`;
    } else {
      return "I'm sorry, I couldn't identify what is in this image.";
    }
  } catch (error) {
    console.error("Error classifying image:", error);
    return "An error occurred while analyzing the image.";
  }
};