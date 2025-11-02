// ============================================
// CHAT INTERFACE COMPONENT
// ============================================
// This is the main UI component where users interact with the AI
// It handles chat messages, slide generation, and preview

import { useState } from 'react';  // React hook for managing component state
import { Send, Download, Loader2 } from 'lucide-react';  // Icons from lucide-react library
import { generateSlides, updateSlides } from '../services/gemini';  // AI functions
import { generatePPT, downloadPPT, downloadPDF } from '../utils/pptGenerator';  // PowerPoint utilities
import './ChatInterface.css';  // Component styles

/**
 * ChatInterface Component
 * 
 * Main component that provides:
 * - Chat interface for user to describe presentations
 * - AI-powered slide generation
 * - Real-time preview of generated slides
 * - Download options (PPTX and PDF)
 */
export default function ChatInterface() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  // useState is a React hook that lets us add state to functional components
  // When state changes, React automatically re-renders the component
  
  const [messages, setMessages] = useState([]);        // Array of chat messages
  const [input, setInput] = useState('');              // Current text in input field
  const [loading, setLoading] = useState(false);       // Whether AI is processing
  const [slides, setSlides] = useState(null);          // Generated slide data from AI
  const [pptBlob, setPptBlob] = useState(null);        // PowerPoint file ready to download

  // ============================================
  // HANDLE USER INPUT AND AI RESPONSE
  // ============================================
  /**
   * Process user message and generate/update slides
   * This function runs when user clicks Send or presses Enter
   */
  const handleSend = async () => {
    // Validation: Don't process empty messages or when already loading
    if (!input.trim() || loading) return;

    // ========================================
    // ADD USER MESSAGE TO CHAT
    // ========================================
    // setMessages updates the messages array by adding new user message
    // 'prev' is the previous state (old messages array)
    // We create a new array with all old messages plus the new one
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    
    // Clear input field
    setInput('');
    
    // Show loading indicator (spinner)
    setLoading(true);

    try {
      // ========================================
      // CALL AI TO GENERATE/UPDATE SLIDES
      // ========================================
      // If slides already exist, update them. Otherwise, create new ones.
      // The ternary operator (? :) is like an if-else in one line
      const result = slides 
        ? await updateSlides(input, slides)   // Update existing slides
        : await generateSlides(input);        // Create new slides

      // Save the slide data to state
      setSlides(result);
      
      // ========================================
      // ADD AI RESPONSE TO CHAT
      // ========================================
      // Add a success message showing what was created
      setMessages(prev => [...prev, { 
        role: 'assistant',  // Message from AI
        content: `Created ${result.slides.length} slides: ${result.title}` 
      }]);

      // ========================================
      // GENERATE POWERPOINT FILE
      // ========================================
      // Convert slide data to PowerPoint blob (downloadable file)
      setPptBlob(await generatePPT(result));
      
    } catch (error) {
      // ========================================
      // HANDLE ERRORS
      // ========================================
      // If something goes wrong (API failure, network issue, etc.)
      // Display error message in chat
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Error: ${error.message}` 
      }]);
      
    } finally {
      // ========================================
      // CLEANUP
      // ========================================
      // This runs whether try succeeded or catch caught an error
      // Hide loading indicator
      setLoading(false);
    }
  };

  // ============================================
  // RENDER THE USER INTERFACE
  // ============================================
  // JSX below defines what users see on screen
  return (
    <div className="chat-container">
      {/* ========================================
          LEFT PANEL: CHAT INTERFACE
          ======================================== */}
      <div className="chat-panel">
        {/* Header with app title */}
        <div className="chat-header">
          <h1 className="chat-title">AI Slides</h1>
          <p className="chat-subtitle">Create presentations with AI</p>
        </div>

        {/* ========================================
            MESSAGES AREA
            ======================================== */}
        <div className="messages-container">
          {/* Loop through all messages and display them */}
          {/* .map() creates a new element for each message */}
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              {/* className changes based on role: "message user" or "message assistant" */}
              <p>{msg.content}</p>
            </div>
          ))}
          
          {/* Show loading spinner only when AI is processing */}
          {/* && is logical AND: show this element only if loading is true */}
          {loading && (
            <div className="loading-indicator">
              <Loader2 className="spinner" size={16} />  {/* Spinning icon */}
              <span>Generating...</span>
            </div>
          )}
        </div>

        {/* ========================================
            INPUT AREA
            ======================================== */}
        <div className="input-container">
          <div className="input-wrapper">
            {/* Text input field */}
            <input
              type="text"
              value={input}  // Controlled input: value comes from state
              onChange={(e) => setInput(e.target.value)}  // Update state on every keystroke
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}  // Send on Enter key
              placeholder="Describe your presentation..."
              className="input-field"
              disabled={loading}  // Disable input while AI is processing
            />
            
            {/* Send button */}
            <button
              onClick={handleSend}  // Call handleSend when clicked
              disabled={loading || !input.trim()}  // Disable if loading or input is empty
              className="send-button"
            >
              <Send size={20} />  {/* Send icon */}
            </button>
          </div>
        </div>
      </div>

      {/* ========================================
          RIGHT PANEL: SLIDE PREVIEW
          ======================================== */}
      <div className="preview-panel">
        {/* Header with title and download buttons */}
        <div className="preview-header">
          <h2 className="preview-title">
            {/* Show slide title if exists, otherwise show "Preview" */}
            {slides ? slides.title : 'Preview'}
          </h2>
          
          {/* Show download buttons only if PowerPoint file is ready */}
          {pptBlob && (
            <div className="download-buttons">
              {/* PPTX Download Button */}
              <button
                onClick={() => downloadPPT(pptBlob, slides.title)}
                className="download-btn pptx"
              >
                <Download size={16} />
                PPTX
              </button>
              
              {/* PDF Download Button */}
              <button
                onClick={() => downloadPDF(slides)}
                className="download-btn pdf"
              >
                <Download size={16} />
                PDF
              </button>
            </div>
          )}
        </div>

        {/* ========================================
            SLIDES PREVIEW AREA
            ======================================== */}
        <div className="slides-container">
          {/* Conditional rendering: show slides or empty state */}
          {slides ? (
            // IF slides exist, show them
            <div className="slides-list">
              {/* Loop through each slide and display it */}
              {slides.slides.map((slide, idx) => (
                <div key={idx} className="slide-card">
                  <div className="slide-content">
                    {/* Slide title */}
                    <h3 className="slide-title">{slide.title}</h3>
                    
                    {/* Slide bullet points */}
                    <div className="slide-body">
                      {/* Loop through each bullet point */}
                      {slide.content.map((item, i) => (
                        <p key={i} className="slide-bullet">• {item}</p>
                      ))}
                    </div>
                    
                    {/* Speaker notes (only show if they exist) */}
                    {slide.notes && (
                      <p className="slide-notes">Notes: {slide.notes}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // ELSE (no slides yet), show empty state
            <div className="empty-state">
              <div className="empty-content">
                <p className="empty-title">No slides yet</p>
                <p className="empty-subtitle">Enter a prompt to generate your presentation</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
