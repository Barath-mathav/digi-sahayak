// src/utils/educator.js
import * as qna from '@tensorflow-models/qna';
import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-wasm';

// This variable will hold our loaded AI model
let model = null;

// --- THIS IS THE FIX ---
// The context is now a single line of text to prevent the AI from getting confused by line breaks.
const context = 'India\'s space program is managed by the Indian Space Research Organisation (ISRO). ISRO was founded in 1969 by Dr. Vikram Sarabhai, who is widely regarded as the father of the Indian space program. The main objective of ISRO is to develop space technology and its application to various national tasks. One of its most notable missions was Chandrayaan-1, which discovered water molecules on the Moon. Another major achievement was the Mars Orbiter Mission (Mangalyaan), which made India the first nation to reach Martian orbit on its first attempt.';

// This function loads the AI model. It only needs to run once.
export const loadModel = async () => {
  if (model) {
    console.log("Model is already loaded.");
    return;
  }
  try {
    console.log("Setting TF backend to wasm...");
    await tf.setBackend('wasm');
    console.log("Loading Q&A model...");
    model = await qna.load();
    console.log("Q&A Model loaded successfully!");
  } catch (error) {
    console.error("Failed to load the Q&A model:", error);
  }
};

// This function uses the loaded model to answer a question
export const answerQuestion = async (question) => {
  if (!model) {
    console.log("Model is not loaded yet.");
    return "The AI Tutor is still initializing. Please try again in a moment.";
  }
  try {
    console.log("Finding answer for:", question);
    const answers = await model.findAnswers(question, context);
    console.log("Found answers:", answers);

    if (answers && answers.length > 0) {
      // Return the most confident answer
      return answers[0].text;
    } else {
      return "I'm sorry, I couldn't find an answer to that in my current knowledge base.";
    }
  } catch (error) {
    console.error("Error finding answer:", error);
    return "An error occurred while trying to find the answer.";
  }
};