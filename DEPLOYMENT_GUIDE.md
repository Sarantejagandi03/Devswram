# DevSwarm Deployment Guide

Complete guide for deploying DevSwarm to production environments.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Database Deployment](#database-deployment)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Environment Configuration](#environment-configuration)
6. [Monitoring & Maintenance](#monitoring--maintenance)

## Prerequisites

- Docker (optional but recommended)
- Git
- Production database (MongoDB Atlas or self-hosted)
- OpenAI API key
- Domain name (for production)
- SSL/TLS certificate (for HTTPS)

## Database Deployment

### Option 1: MongoDB Atlas (Recommended for beginners)

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free account

2. **Create Cluster**
   - Click "Create Cluster"
   - Choose free tier (M0)
   - Select region closest to your app
   - Create cluster

3. **Create Database User**
   - Go to Database Access
   - Create database user with strong password
   - Note username and password

4. **Get Connection String**
   - Go to Clusters
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<username>` and `<password>` with your credentials

5. **Update .env**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/devswarm?retryWrites=true&w=majority
   ```

### Option 2: Self-hosted MongoDB

1. **Install MongoDB on Server**
   ```bash
   # Ubuntu/Debian
   sudo apt-get install -y mongodb

   # CentOS/RHEL
   sudo yum install -y mongodb-server

   # macOS
   brew install mongodb-community
   ```

2. **Configure MongoDB**
   ```bash
   # Edit config file
   sudo nano /etc/mongod.conf
   
   # Enable authentication
   # Uncomment/add:
   # security:
   #   authorization: enabled
   ```

3. **Create Admin User**
   ```bash
   mongosh
   > use admin
   > db.createUser({ user: "admin", pwd: "password", roles: ["root"] })
   > exit
   ```

4. **Start MongoDB**
   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

## Backend Deployment

### Option 1: Deploy to Heroku

1. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Windows
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   
   # Linux
   curl https://cli-assets.heroku.com/install.sh | sh
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/devswarm
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set OPENAI_API_KEY=sk-your-key
   heroku config:set NODE_ENV=production
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

6. **View Logs**
   ```bash
   heroku logs --tail
   ```

### Option 2: Deploy to Railway

1. **Connect GitHub Account**
   - Go to https://railway.app
   - Sign up and connect GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your devswarm repo

3. **Add Environment Variables**
   - Select your backend service
   - Go to Variables
   - Add all `.env` variables

4. **Deploy**
   - Railway auto-deploys on push to main
   - View logs in dashboard

### Option 3: Deploy to DigitalOcean

1. **Create Droplet**
   ```bash
   # 2GB RAM, $6/month recommended
   # Select Ubuntu 22.04 LTS
   ```

2. **SSH into Server**
   ```bash
   ssh root@your_server_ip
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Install PM2 (Process Manager)**
   ```bash
   sudo npm install -g pm2
   ```

5. **Clone Repository**
   ```bash
   cd /home/app
   git clone https://github.com/your-repo/devswarm.git
   cd devswarm/backend
   npm install
   ```

6. **Create .env File**
   ```bash
   nano .env
   # Add all your environment variables
   ```

7. **Start with PM2**
   ```bash
   pm2 start server.js --name devswarm-backend
   pm2 save
   pm2 startup
   ```

8. **Setup Nginx Reverse Proxy**
   ```bash
   sudo apt-get install -y nginx
   sudo nano /etc/nginx/sites-available/default
   ```

   Add to server block:
   ```nginx
   location /api/ {
     proxy_pass http://localhost:5000/api/;
     proxy_http_version 1.1;
     proxy_set_header Upgrade $http_upgrade;
     proxy_set_header Connection 'upgrade';
     proxy_set_header Host $host;
     proxy_cache_bypass $http_upgrade;
   }
   ```

9. **Enable HTTPS with Let's Encrypt**
   ```bash
   sudo apt-get install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

### Option 4: Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   
   WORKDIR /app
   
   COPY package*.json ./
   RUN npm install --production
   
   COPY . .
   
   EXPOSE 5000
   
   CMD ["npm", "start"]
   ```

2. **Create .dockerignore**
   ```
   node_modules
   .git
   .env
   ```

3. **Build Image**
   ```bash
   docker build -t devswarm-backend .
   ```

4. **Run Container**
   ```bash
   docker run -p 5000:5000 \
     -e MONGODB_URI=mongodb+srv://... \
     -e OPENAI_API_KEY=sk-... \
     -e JWT_SECRET=your-secret \
     devswarm-backend
   ```

## Frontend Deployment

### Option 1: Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Configure Environment**
   - Add `VITE_API_URL` environment variable in Vercel dashboard
   - Set value to your backend URL

### Option 2: Deploy to Netlify

1. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Create netlify.toml**
   ```toml
   [build]
   command = "npm run build"
   publish = "dist"
   
   [[redirects]]
   from = "/api/*"
   to = "https://your-backend-url/api/:splat"
   status = 200
   ```

3. **Deploy**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

### Option 3: GitHub Pages

1. **Update vite.config.js**
   ```javascript
   export default {
     base: '/devswarm/',  // if deploying to subdirectory
     // ...
   }
   ```

2. **Build**
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy**
   ```bash
   git add dist/
   git commit -m "Deploy"
   git push origin main
   ```

### Option 4: Traditional Hosting

1. **Build**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload to Server**
   ```bash
   # Upload entire dist/ folder to web root
   # Using FTP, SFTP, or rsync
   rsync -avz dist/ user@server:/var/www/html/
   ```

3. **Configure Server**
   - Ensure all routes redirect to index.html
   - Enable gzip compression
   - Set proper cache headers

## Environment Configuration

### Backend Environment Variables
```env
# Production
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://...

# Authentication
JWT_SECRET=generate_strong_random_key

# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4

# Security
CORS_ORIGIN=https://your-frontend-domain.com

# Logging
LOG_LEVEL=error
```

### Frontend Environment Variables
```
VITE_API_URL=https://your-backend-domain.com/api
```

### Security Checklist
- [ ] Change all default credentials
- [ ] Use strong JWT secret (32+ characters)
- [ ] Enable HTTPS everywhere
- [ ] Set secure CORS origins
- [ ] Rotate API keys regularly
- [ ] Use environment variables for secrets
- [ ] Enable database authentication
- [ ] Set up firewall rules
- [ ] Enable rate limiting
- [ ] Monitor for suspicious activity

## Monitoring & Maintenance

### Uptime Monitoring

1. **Using UptimeRobot (Free)**
   - Go to https://uptimerobot.com
   - Create account
   - Add monitors for backend and frontend URLs
   - Get alerts if services go down

2. **Using Heroku Monitor**
   - Built into Heroku
   - View in Dashboard
   - Configure alerts

### Error Tracking

1. **Sentry Integration**
   ```bash
   npm install @sentry/node
   ```

2. **Configure in server.js**
   ```javascript
   const Sentry = require('@sentry/node');
   
   Sentry.init({
     dsn: process.env.SENTRY_DSN,
     environment: process.env.NODE_ENV
   });
   ```

### Logging

1. **View Logs**
   ```bash
   # Heroku
   heroku logs --tail
   
   # Railway
   # Check dashboard
   
   # PM2
   pm2 logs
   ```

### Database Backup

1. **MongoDB Atlas**
   - Automatic daily backups
   - Configure backup policy
   - Manual backup/restore available

2. **Self-hosted**
   ```bash
   # Backup
   mongodump --uri mongodb+srv://user:pass@host/dbname
   
   # Restore
   mongorestore --uri mongodb+srv://user:pass@host/dbname dump/
   ```

### Performance Optimization

1. **Enable Compression**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Caching Headers**
   ```javascript
   app.use(express.static('public', {
     maxAge: '1d'
   }));
   ```

3. **Database Indexing**
   ```javascript
   projectSchema.index({ owner: 1, createdAt: -1 });
   ```

### Regular Maintenance

- [ ] Update Node.js dependencies monthly
- [ ] Review and rotate secrets quarterly
- [ ] Check database usage and optimize
- [ ] Review error logs weekly
- [ ] Monitor API response times
- [ ] Check storage usage
- [ ] Test backup/restore procedures
- [ ] Review security logs

## Scaling

### Horizontal Scaling

1. **Load Balancing**
   - Use Nginx as reverse proxy
   - Configure multiple backend instances
   - Use sticky sessions for WebSocket

2. **Database Scaling**
   - MongoDB Atlas auto-scaling
   - Read replicas for distribution
   - Connection pooling

### Vertical Scaling

1. **Upgrade Resources**
   - Increase Droplet/server RAM
   - Increase MongoDB storage
   - Upgrade server tier

## Troubleshooting Deployment

### Backend Won't Start
```bash
# Check logs
heroku logs --tail  # for Heroku
pm2 logs  # for PM2
docker logs container_id  # for Docker

# Check environment variables
heroku config  # for Heroku
echo $ENVIRONMENT_VAR  # for terminal

# Restart service
pm2 restart app_name
docker restart container_id
```

### Database Connection Issues
```bash
# Test connection string
mongosh mongodb+srv://user:pass@host/db

# Check credentials
# Verify IP whitelist in Atlas
# Check firewall rules
```

### Frontend Not Loading
```bash
# Check build output
npm run build

# Verify environment variables
# Check API URL configuration
# Clear browser cache and reload
```

## Recovery Procedures

### Backend Crash Recovery
```bash
# With PM2
pm2 restart all

# With Docker
docker restart container_id

# With Heroku
heroku restart
```

### Database Recovery
```bash
# Restore from backup
mongorestore --archive=backup.archive
```

### Rollback Procedure
```bash
# Git rollback
git revert <commit-hash>
git push

# Will auto-redeploy with previous version
```

---

## Support Resources

- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [MongoDB Production Checklist](https://docs.mongodb.com/manual/administration/production-checklist/)
- [Security Best Practices](https://cheatsheetseries.owasp.org/)
- [Heroku Documentation](https://devcenter.heroku.com/)
- [Digital Ocean Guides](https://www.digitalocean.com/community/tutorials)

---

**Congratulations on deploying DevSwarm to production! 🎉**

Last Updated: 2024
