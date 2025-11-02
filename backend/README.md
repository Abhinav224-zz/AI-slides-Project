# Backend - AI Slides

Express.js backend server for AI Slides application.

## Quick Start

### Install Dependencies
```bash
npm install
```

### Configure Environment
```bash
cp .env.example .env
# Edit .env and configure required variables
```

Required environment variables:
```env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
```

### Run Development Server
```bash
npm run dev
```

Server will start at http://localhost:3001

### Run Production Server
```bash
npm start
```

## API Endpoints

### Health Check
```
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "message": "AI Slides Backend"
}
```

## Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `PORT` | No | Server port (auto-assigned on Render) | `3001` |
| `GEMINI_API_KEY` | Yes | Google Gemini API key | `AIza...` |
| `FRONTEND_URL` | Yes | Frontend URL for CORS | `http://localhost:5173` |
| `NODE_ENV` | No | Environment mode | `development` or `production` |

## CORS Configuration

The server is configured to accept requests only from the URL specified in `FRONTEND_URL`. This prevents unauthorized access to your API.

**Local Development:**
```env
FRONTEND_URL=http://localhost:5173
```

**Production:**
```env
FRONTEND_URL=https://your-app.vercel.app
```

## Technologies

- **Express 5.1.0** - Web framework
- **CORS 2.8.5** - Cross-origin resource sharing
- **dotenv 17.2.3** - Environment configuration
- **@google/generative-ai 0.24.1** - Gemini AI SDK (for future use)

## Project Structure

```
backend/
├── server.js          # Main server file
├── package.json       # Dependencies
├── .env.example       # Environment template
├── .env              # Local environment (gitignored)
└── .gitignore        # Git ignore rules
```

## Deployment to Render

### Prerequisites
- Push code to GitHub
- Have a Render account

### Steps

1. **Create Web Service:**
   - Go to Render dashboard
   - Click "New +" → "Web Service"
   - Connect GitHub repository

2. **Configure:**
   - **Root Directory:** `backend`
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

3. **Environment Variables:**
   ```
   GEMINI_API_KEY=your_api_key
   FRONTEND_URL=https://your-frontend.vercel.app
   NODE_ENV=production
   ```

4. **Deploy** and copy your backend URL

### Important Notes

- Render free tier spins down after 15 minutes of inactivity
- First request after spin-down may take 30-60 seconds
- Consider paid tier for production applications

## Development

### Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload

### Adding New Routes

Edit `server.js`:

```javascript
// Example route
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    // Your logic here
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

## Troubleshooting

### CORS Errors

**Problem:** Frontend can't connect to backend

**Solution:**
1. Check `FRONTEND_URL` matches exactly (no trailing slash)
2. Verify backend is running
3. Check browser console for specific error

### Environment Variables Not Loading

**Problem:** Server crashes with "undefined" errors

**Solution:**
```bash
# Verify .env file exists
ls -la

# Check contents
cat .env

# Ensure dotenv is installed
npm install dotenv
```

### Port Already in Use

**Problem:** `Port 3001 is already in use`

**Solution:**
```bash
# Windows - Find and kill process
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Or change port in .env
PORT=3002
```

## Security Considerations

- Never commit `.env` files to Git
- Keep API keys secure
- Use environment variables for sensitive data
- Enable CORS only for trusted origins
- Validate all user inputs
- Use HTTPS in production

## Future Enhancements

- [ ] Add API routes for AI generation
- [ ] Implement rate limiting
- [ ] Add request validation
- [ ] Database integration
- [ ] User authentication
- [ ] Logging middleware
- [ ] Error handling middleware

## License

MIT
