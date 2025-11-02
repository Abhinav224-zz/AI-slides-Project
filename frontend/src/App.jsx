// ============================================
// MAIN APP COMPONENT
// ============================================
// This is the root component of the application
// It simply renders the ChatInterface component

import ChatInterface from './components/ChatInterface'  // Import the main chat UI

/**
 * App Component
 * 
 * This is the top-level component that wraps the entire application.
 * Currently, it only renders the ChatInterface, but you can add:
 * - Navigation bars
 * - Authentication
 * - Routing (multiple pages)
 * - Global state management
 */
function App() {
  return <ChatInterface />  // Render the chat interface
}

// Export this component so other files can import it
export default App
