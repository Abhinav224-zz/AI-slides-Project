# AI-Powered Slide Generator 🎨

An intelligent presentation creation tool that leverages Google's Gemini AI to generate and edit PowerPoint presentations through a conversational chat interface.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Local Development Setup](#local-development-setup)
- [Production Deployment](#production-deployment)
- [Usage Guide](#usage-guide)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Assumptions & Limitations](#assumptions--limitations)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)

---

## ✨ Features

- 🤖 **AI-Powered Generation** - Uses Gemini 2.0 Flash Exp model for intelligent content creation
- 💬 **Conversational Interface** - Natural language chat UI for creating and editing presentations
- 📊 **Real-time Preview** - Live preview panel showing generated slides
- ✏️ **Iterative Editing** - Modify presentations through follow-up prompts
- 📥 **Export Options** - Download as PPTX format
- 🎯 **Smart Content** - AI generates structured slides with titles, bullet points, and speaker notes
- 🎨 **Modern UI** - Clean, responsive interface built with React and CSS
- 🚀 **Fast & Lightweight** - Built with Vite for optimal performance

---

## 🛠 Tech Stack

### Frontend
- **Framework:** React 19.1.1
- **Build Tool:** Vite 7.1.7
- **Styling:** Custom CSS (index.css, App.css, ChatInterface.css)
- **Icons:** Lucide React 0.552.0
- **AI Integration:** @google/generative-ai 0.24.1
- **PPT Generation:** pptxgenjs 4.0.1

### Backend
- **Runtime:** Node.js
- **Framework:** Express 5.1.0
- **Middleware:** CORS 2.8.5
- **Environment:** dotenv 17.2.3
- **AI Integration:** @google/generative-ai 0.24.1

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)
- **Git** (for version control)
- **Google Gemini API Key** (free tier available)

### Getting a Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key (keep it secure!)

---

## 🚀 Local Development Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd "JOB Project"
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add your Gemini API key
# VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
```

**Start frontend development server:**
```bash
npm run dev
```

Frontend will be available at: **http://localhost:5173**

### 3. Backend Setup (Optional for Local Development)

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and configure:
# PORT=3001
# GEMINI_API_KEY=your_gemini_api_key
# FRONTEND_URL=http://localhost:5173
```

**Start backend server:**
```bash
npm start

# Or for development with auto-reload:
npm run dev
```

Backend will be available at: **http://localhost:3001**

---

## 🌐 Production Deployment

This project is designed to be deployed with:
- **Frontend:** Vercel (or any static hosting)
- **Backend:** Render (or any Node.js hosting)

### Deploying Backend to Render

1. **Push code to GitHub**

2. **Create Web Service on Render:**
   - Visit [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   
3. **Configure Service:**
   - **Name:** `ai-slides-backend` (or your choice)
   - **Root Directory:** `backend`
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free (or paid for better performance)

4. **Add Environment Variables:**
   ```
   GEMINI_API_KEY=your_gemini_api_key
   FRONTEND_URL=https://your-app.vercel.app
   NODE_ENV=production
   ```

5. **Deploy** and copy your backend URL (e.g., `https://ai-slides-backend.onrender.com`)

### Deploying Frontend to Vercel

1. **Push code to GitHub**

2. **Create Project on Vercel:**
   - Visit [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New..." → "Project"
   - Import your GitHub repository

3. **Configure Project:**
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

4. **Add Environment Variables:**
   ```
   VITE_GEMINI_API_KEY=your_gemini_api_key
   VITE_BACKEND_URL=https://ai-slides-backend.onrender.com
   ```

5. **Deploy** and copy your frontend URL

### Post-Deployment Configuration

**Update CORS on Backend:**
1. Go to Render dashboard → Your service → Environment
2. Update `FRONTEND_URL` with your actual Vercel URL
3. Service will auto-redeploy

**Verify Deployment:**
- Backend health: `https://your-backend.onrender.com/health`
- Frontend: Open your Vercel URL in browser

---

## 📖 Usage Guide

### Creating Your First Presentation

1. **Open the application** in your browser
2. **Enter a prompt** in the chat input, for example:
   ```
   Create a 7-slide presentation about renewable energy
   ```
3. **Wait for generation** - AI will process your request (5-15 seconds)
4. **Review slides** in the preview panel
5. **Download** using the PPTX button

### Editing Presentations

After generating slides, you can modify them with follow-up prompts:

```
Make slide 3 more detailed about solar power
Add a slide about wind energy after slide 4
Change the title to "Green Energy Solutions"
Add speaker notes to all slides
Make the content more beginner-friendly
```

### Example Prompts

**Initial Generation:**
- "Create a 10-slide presentation about machine learning for beginners"
- "Make a business pitch deck for an AI startup with market analysis"
- "Generate training slides about React hooks with code examples"
- "Create a marketing plan presentation for a new product launch"

**Editing & Refinement:**
- "Add more examples to slide 2"
- "Simplify the language in slide 5"
- "Remove slide 7 and merge its content with slide 6"
- "Add a conclusion slide at the end"
- "Make all slides more concise"

### Download Options

- **PPTX:** Native PowerPoint format with full compatibility
- **PDF:** Currently downloads as PPTX (convert using PowerPoint/LibreOffice)

---

## 📂 Project Structure

```
JOB Project/
├── frontend/                    # React frontend application
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatInterface.jsx      # Main chat UI component
│   │   │   └── ChatInterface.css      # Chat UI styles
│   │   ├── services/
│   │   │   └── gemini.js             # Gemini AI API integration
│   │   ├── utils/
│   │   │   └── pptGenerator.js       # PowerPoint generation logic
│   │   ├── App.jsx                   # Root component
│   │   ├── App.css                   # App styles
│   │   ├── main.jsx                  # Entry point
│   │   └── index.css                 # Global styles
│   ├── index.html                    # HTML template
│   ├── vite.config.js               # Vite configuration
│   ├── package.json                 # Frontend dependencies
│   ├── .env.example                 # Environment template
│   └── .gitignore
│
├── backend/                     # Express backend server
│   ├── server.js                # Main server file
│   ├── package.json             # Backend dependencies
│   ├── .env.example             # Environment template
│   └── .gitignore
│
├── README.md                    # This file
├── QUICKSTART.md               # Quick start guide
└── DEPLOYMENT.md               # Detailed deployment guide
```

---

## 🔐 Environment Variables

### Frontend Environment Variables

Create `frontend/.env`:

```env
# Required: Your Gemini API key for AI generation
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Backend URL (if using backend server)
VITE_BACKEND_URL=http://localhost:3001
# For production: https://your-backend.onrender.com
```

### Backend Environment Variables

Create `backend/.env`:

```env
# Server port (Render will provide this in production)
PORT=3001

# Required: Gemini API key for server-side calls
GEMINI_API_KEY=your_gemini_api_key_here

# Required: Frontend URL for CORS configuration
FRONTEND_URL=http://localhost:5173
# For production: https://your-app.vercel.app

# Optional: Environment mode
NODE_ENV=development
# For production: production
```

---

## 🔌 API Documentation

### Gemini AI Integration

**Service:** `frontend/src/services/gemini.js`

#### `generateSlides(prompt)`
Generates a new presentation from scratch.

**Parameters:**
- `prompt` (string): User's description of desired presentation

**Returns:**
```javascript
{
  title: string,
  slides: [
    {
      title: string,
      content: string[],  // Array of bullet points
      notes: string       // Speaker notes
    }
  ]
}
```

**Example:**
```javascript
const result = await generateSlides("Create a presentation about AI");
```

#### `updateSlides(prompt, currentSlides)`
Updates an existing presentation based on user request.

**Parameters:**
- `prompt` (string): User's edit instructions
- `currentSlides` (object): Current presentation data

**Returns:** Same format as `generateSlides()`

**Example:**
```javascript
const updated = await updateSlides("Add more details", currentSlides);
```

### PowerPoint Generation

**Service:** `frontend/src/utils/pptGenerator.js`

#### `generatePPT(slidesData)`
Creates a PowerPoint blob from JSON data.

**Parameters:**
- `slidesData` (object): Presentation data from Gemini

**Returns:** Promise<Blob>

#### `downloadPPT(blob, title)`
Triggers browser download of PowerPoint file.

**Parameters:**
- `blob` (Blob): PowerPoint file blob
- `title` (string): Filename (auto-sanitized)

### Backend API (Currently Basic)

#### `GET /health`
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "AI Slides Backend"
}
```

---

## 📝 Assumptions & Limitations

### Assumptions Made

1. **Internet Connection:** Application requires active internet for Gemini API calls
2. **Modern Browser:** Assumes browser supports ES6+, Fetch API, and Blob downloads
3. **API Key Security:** Frontend implementation exposes API key (client-side calls)
   - *Recommendation:* Move to backend for production security
4. **PowerPoint Format:** Uses pptxgenjs library with basic formatting
   - No custom themes, animations, or advanced features
5. **PDF Export:** Currently exports PPTX with user notification to convert manually
   - Future: Server-side PDF conversion planned
6. **Single User:** No authentication or multi-user support
7. **Session Management:** Slides data stored in component state (lost on refresh)
8. **CORS Configuration:** Backend configured for specific frontend origins only

### Current Limitations

1. **No Persistence:** Presentations not saved to database
2. **No User Accounts:** Anonymous usage only
3. **Limited Customization:** Fixed slide template and styling
4. **No Images:** Text-only presentations (no image generation/upload)
5. **No Collaboration:** Single-user editing only
6. **File Size:** Large presentations may cause performance issues
7. **Rate Limits:** Subject to Gemini API free tier limits
8. **Basic Error Handling:** Limited error recovery and validation

### Browser Compatibility

- **Supported:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Not Tested:** Internet Explorer, older mobile browsers

### API Rate Limits

Gemini API Free Tier:
- 60 requests per minute
- 1,500 requests per day
- Consider paid tier for production use

---

## 🔧 Troubleshooting

### Common Issues

#### "Failed to fetch" or API Errors

**Cause:** Invalid or missing API key

**Solution:**
```bash
cd frontend
# Verify .env file exists and has correct key
cat .env

# Key should start with: AIza...
VITE_GEMINI_API_KEY=AIzaSy...
```

#### Dependencies Not Installed

**Symptoms:** Import errors, module not found

**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install

cd ../backend
rm -rf node_modules package-lock.json
npm install
```

#### Port Already in Use

**Error:** `Port 5173 is already in use`

**Solution:**
```bash
# Option 1: Kill process on port
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Option 2: Change port in vite.config.js
export default defineConfig({
  server: { port: 3000 }
})
```

#### CORS Errors (Backend)

**Error:** `Access-Control-Allow-Origin` blocked

**Solution:**
1. Verify `FRONTEND_URL` in backend `.env` matches your frontend URL exactly
2. Check backend console for allowed origins
3. Ensure no trailing slashes in URLs

#### Slides Not Generating

**Possible Causes:**
- API key invalid/expired
- Rate limit exceeded
- Network connectivity issues
- Malformed prompt

**Debug Steps:**
1. Check browser console for errors
2. Verify API key is active in Google AI Studio
3. Try simpler prompt: "Create 3 slides about dogs"
4. Check Gemini API status page

#### Download Not Working

**Symptoms:** Button click has no effect

**Solution:**
1. Check browser popup blocker settings
2. Verify slides were generated successfully
3. Open browser console for JavaScript errors
4. Try different browser

### Getting Help

1. Check existing GitHub issues
2. Review QUICKSTART.md for basic setup
3. Review DEPLOYMENT.md for deployment issues
4. Open new issue with:
   - Error message/screenshot
   - Steps to reproduce
   - Browser/OS version
   - Relevant console logs

---

## 🗺 Roadmap

### Phase 1: Core Improvements (Q1 2025)
- [ ] Backend API for secure key management
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] User authentication (JWT-based)
- [ ] Session persistence

### Phase 2: Features (Q2 2025)
- [ ] True PDF export with server-side conversion
- [ ] Custom themes and color schemes
- [ ] Template library
- [ ] Image generation integration (DALL-E/Stable Diffusion)
- [ ] Slide reordering via drag-and-drop

### Phase 3: Advanced (Q3 2025)
- [ ] Real-time collaboration
- [ ] Version history
- [ ] Slide animations and transitions
- [ ] Charts and diagrams generation
- [ ] Import from existing presentations

### Phase 4: Enterprise (Q4 2025)
- [ ] Team workspaces
- [ ] Brand kit management
- [ ] Advanced analytics
- [ ] API for external integrations
- [ ] On-premise deployment option

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ using Google Gemini AI**
