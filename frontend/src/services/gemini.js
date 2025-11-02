// ============================================
// GEMINI AI SERVICE
// ============================================
// This file handles all communication with Google's Gemini AI
// It generates and updates presentation slides based on user prompts

import { GoogleGenerativeAI } from '@google/generative-ai';

// ============================================
// INITIALIZE GEMINI AI
// ============================================
// Create a new instance of Google Generative AI
// API key is loaded from environment variable (VITE_GEMINI_API_KEY in .env)
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

// Configure the AI model to use
const model = genAI.getGenerativeModel({
  model: 'gemini-2.0-flash-exp',  // Using Gemini 2.0 Flash (fast & efficient)
  generationConfig: {
    responseMimeType: 'application/json',  // Force AI to return JSON format
  }
});

// ============================================
// GENERATE NEW SLIDES
// ============================================
/**
 * Generate a complete presentation from scratch
 * 
 * @param {string} prompt - User's description of what presentation they want
 * @returns {Promise<Object>} - Slide data with structure:
 *   {
 *     title: "Presentation Title",
 *     slides: [
 *       {
 *         title: "Slide Title",
 *         content: ["Bullet point 1", "Bullet point 2"],
 *         notes: "Speaker notes"
 *       }
 *     ]
 *   }
 */
export async function generateSlides(prompt) {
  // Create a detailed prompt for the AI
  const aiPrompt = `Create a presentation about: "${prompt}". 
  Return JSON: { title: string, slides: [{ title: string, content: string[], notes: string }] }`;
  
  // Send prompt to AI and wait for response
  const result = await model.generateContent(aiPrompt);
  
  // Parse the JSON response and return it
  return JSON.parse(result.response.text());
}

// ============================================
// UPDATE EXISTING SLIDES
// ============================================
/**
 * Modify existing slides based on user feedback
 * 
 * @param {string} prompt - User's request for changes (e.g., "make it shorter", "add a slide about X")
 * @param {Object} currentSlides - The existing slide data to be modified
 * @returns {Promise<Object>} - Updated slide data in same format as generateSlides
 */
export async function updateSlides(prompt, currentSlides) {
  // Create a prompt that includes the current slides and the user's request
  const aiPrompt = `Update this presentation: ${JSON.stringify(currentSlides)}
  User request: "${prompt}". Return updated JSON in same format.`;
  
  // Send prompt to AI and wait for response
  const result = await model.generateContent(aiPrompt);
  
  // Parse and return the updated slides
  return JSON.parse(result.response.text());
}
