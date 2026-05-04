# DevSwarm - Quick Start Guide

Get DevSwarm up and running in 5 minutes! 🚀

## Prerequisites

Make sure you have installed:
- **Node.js** v16 or higher - [Download](https://nodejs.org)
- **MongoDB** (local or use MongoDB Atlas) - [Setup Guide](https://www.mongodb.com/docs/manual/installation/)
- **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)
- **Git** (optional) - [Download](https://git-scm.com)

## Step 1: Backend Setup (2 min)

### Navigate to backend
```bash
cd devswarm/backend
```

### Install dependencies
```bash
npm install
```

### Create `.env` file
Create a file named `.env` with these contents:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/devswarm
JWT_SECRET=your_super_secret_key_change_in_production
OPENAI_API_KEY=sk-your-openai-api-key-here
CORS_ORIGIN=http://localhost:5173
```

**Get your OpenAI API Key:**
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy and paste it in `.env`

### Verify MongoDB is running
```bash
# Windows: Make sure MongoDB Server is running
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
# Or use MongoDB Atlas (cloud): mongodb+srv://user:pass@cluster.mongodb.net/devswarm
```

### Start backend
```bash
npm run dev
```

✅ Backend running at `http://localhost:5000`

## Step 2: Frontend Setup (2 min)

### Open new terminal and navigate to frontend
```bash
cd devswarm/frontend
```

### Install dependencies
```bash
npm install
```

### Start frontend dev server
```bash
npm run dev
```

✅ Frontend running at `http://localhost:5173`

## Step 3: Try It Out! (1 min)

### Open the app
Open your browser and go to: **http://localhost:5173**

### Create a test project
1. Click **"New Project"**
2. Fill in details:
   - **Title**: "Build a Blog Platform"
   - **Description**: "Create a blog with user authentication, post creation, comments"
   - **Features**: Add "User Auth", "Create Posts", "Comments"
   - **Tech Stack**: Add "React", "Express", "MongoDB"
3. Click **"Create Project"**

### Start the workflow
1. Click on your new project
2. Click **"Start Workflow"** button
3. Watch agents initialize and tasks distribute!

### Explore
- **Workflow Tab**: See development stages
- **Agents Tab**: Monitor agent status
- **Communications Tab**: See agent interactions

## Common Commands

### Backend
```bash
# Development mode (auto-restart)
npm run dev

# Production mode
npm start

# Run tests
npm test
```

### Frontend
```bash
# Development server
npm run dev

# Build for production
npm build

# Run tests
npm test
```

## Troubleshooting

### "Cannot connect to MongoDB"
```bash
# Check if MongoDB is running
mongosh

# If local MongoDB isn't installed, use MongoDB Atlas instead:
# 1. Create account at mongodb.com/cloud/atlas
# 2. Create a cluster
# 3. Get connection string
# 4. Update MONGODB_URI in .env
```

### "Invalid OpenAI API Key"
- Verify key starts with `sk-`
- Check it's copied completely without spaces
- Ensure your account has API credits

### "Port 5000 already in use"
```bash
# Windows
netstat -ano | findstr :5000
# Linux/Mac
lsof -i :5000

# Then kill the process or change PORT in .env
```

### Frontend blank page
```bash
# Clear cache and restart
# Ctrl + Shift + Delete (clear cache)
# Then reload page
```

### CORS errors
- Make sure `CORS_ORIGIN` in backend `.env` matches frontend URL
- Check both servers are running

## Next Steps

1. **Customize Agents**: Edit `backend/utils/agentOrchestrator.js`
2. **Add Features**: Create new API endpoints
3. **Improve UI**: Modify React components
4. **Connect Database**: Use MongoDB Atlas for cloud storage

## File Structure Quick Reference

```
devswarm/
├── backend/
│   ├── .env                 ← Put your secrets here
│   ├── server.js            ← Main server file
│   ├── controllers/         ← Business logic
│   ├── models/              ← Database schemas
│   ├── routes/              ← API endpoints
│   └── utils/               ← Helper functions
│
├── frontend/
│   ├── src/
│   │   ├── components/      ← React components
│   │   ├── store/           ← State management
│   │   └── App.jsx          ← Main app
│   └── package.json
│
└── README.md                ← Full documentation
```

## API Quick Test

Once both servers are running, test the API:

### Create a project (using any REST client or curl)
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Project",
    "description": "Testing DevSwarm",
    "features": ["Feature 1"],
    "techStack": ["React", "Node.js"],
    "constraints": ["Must use MongoDB"]
  }'
```

### Get all projects
```bash
curl http://localhost:5000/api/projects
```

## Performance Tips

- **Local MongoDB**: Faster for development
- **MongoDB Atlas**: Better for sharing/deployment
- **Clear node_modules**: `rm -rf node_modules && npm install` if issues
- **Update Node.js**: Keep Node.js updated for best performance

## Production Deployment

When ready to deploy:

1. **Backend**: Deploy to Heroku, Railway, or DigitalOcean
2. **Frontend**: Build and deploy to Vercel, Netlify, or GitHub Pages
3. **Database**: Use MongoDB Atlas (free tier available)
4. **API Key**: Use environment variables, never commit secrets

## Need Help?

- 📚 **Full Docs**: See README.md
- 🔍 **Check Logs**: Browser console (F12) and terminal output
- 🤖 **Agent Logs**: Backend terminal shows agent activities
- 🌐 **Network Tab**: Check API calls in browser DevTools

## Quick Reference

| Component | URL | Port |
|-----------|-----|------|
| Frontend | http://localhost:5173 | 5173 |
| Backend API | http://localhost:5000 | 5000 |
| MongoDB | localhost | 27017 |

---

**You're all set! 🎉 Happy developing with DevSwarm!**

Questions? Check the full README.md for detailed documentation.
