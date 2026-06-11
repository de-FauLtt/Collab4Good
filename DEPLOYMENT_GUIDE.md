# Deployment Guide

This guide covers deploying the CollabForGood NGO Resource Sharing Platform to various cloud platforms.

## Prerequisites

- GitHub repository with your code
- MongoDB Atlas account (for production database)
- Cloudinary account (for file uploads)
- Email service (Gmail or SendGrid)
- Domain name (optional but recommended)

## Platform Options

### Option 1: Railway (Backend) + Vercel (Frontend) - Recommended

#### Backend Deployment on Railway

1. **Prepare for Deployment**
   - Ensure all environment variables are set in Railway
   - Add `"engines": { "node": "18.x" }` to server/package.json
   - Add `"start": "node src/index.js"` to server/package.json scripts

2. **Deploy to Railway**
   - Go to [railway.app](https://railway.app)
   - Click "New Project" → "Deploy from GitHub"
   - Select your repository
   - Railway will detect it as a Node.js project

3. **Configure Environment Variables**
   Add these in Railway → Settings → Variables:
   ```
   PORT=5000
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email
   EMAIL_PASSWORD=your_app_password
   CLIENT_URL=your_vercel_frontend_url
   ADMIN_EMAIL=admin@yourdomain.com
   ADMIN_PASSWORD=secure_password
   ```

4. **Get Backend URL**
   - Railway will provide a URL like: `https://your-app.railway.app`
   - Copy this for frontend configuration

#### Frontend Deployment on Vercel

1. **Prepare for Deployment**
   - Update `client/.env` with: `VITE_API_URL=your_railway_backend_url`
   - Add `"build": "vite build"` to client/package.json scripts
   - Ensure `vite.config.js` has correct base path if needed

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project" → "Import"
   - Select your GitHub repository
   - Set Root Directory to `client`
   - Add environment variable: `VITE_API_URL=your_railway_backend_url`

3. **Configure Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS settings as instructed

### Option 2: Render

#### Backend on Render

1. Go to [render.com](https://render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Set Root Directory to `server`
5. Configure:
   - Build Command: `npm install`
   - Start Command: `node src/index.js`
   - Add all environment variables

#### Frontend on Render

1. Create a new "Web Service"
2. Set Root Directory to `client`
3. Configure:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run preview` or use Static Site option
   - Add `VITE_API_URL` environment variable

### Option 3: Heroku (Alternative)

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Add buildpack: `heroku buildpacks:add heroku/nodejs`
5. Set environment variables: `heroku config:set KEY=VALUE`
6. Deploy: `git push heroku main`

## Database Setup (MongoDB Atlas)

1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier)
3. Create database user with read/write permissions
4. Network Access → IP Whitelist → Add `0.0.0.0/0` (for all IPs)
5. Click "Connect" → "Connect your application"
6. Copy connection string and use in environment variables

## File Upload Setup (Cloudinary)

1. Create account at [Cloudinary](https://cloudinary.com)
2. Dashboard → Settings → API Keys
3. Copy credentials to environment variables
4. Configure upload presets if needed

## Email Setup

### Gmail (Free)
1. Enable 2FA on Google Account
2. Generate App Password
3. Use App Password in EMAIL_PASSWORD

### SendGrid (Recommended for Production)
1. Create account at [SendGrid](https://sendgrid.com)
2. Verify sender identity
3. Create API Key
4. Use SMTP credentials from SendGrid

## Post-Deployment Checklist

- [ ] Test all API endpoints
- [ ] Test file uploads
- [ ] Test email notifications
- [ ] Test real-time chat
- [ ] Verify database connection
- [ ] Check CORS configuration
- [ ] Set up custom domain
- [ ] Configure SSL/HTTPS
- [ ] Set up monitoring/logging
- [ ] Test admin functionality
- [ ] Verify environment variables

## Troubleshooting

### Common Issues

**CORS Errors:**
- Ensure CLIENT_URL matches your frontend domain
- Check CORS configuration in server/src/index.js

**Database Connection:**
- Verify MongoDB URI is correct
- Check IP whitelisting in Atlas
- Ensure database user has correct permissions

**File Upload Failures:**
- Verify Cloudinary credentials
- Check file size limits
- Ensure upload middleware is configured

**Email Not Sending:**
- Verify SMTP credentials
- Check if ports are blocked
- Test with a simple email first

## Monitoring & Logging

### Railway
- Built-in metrics and logs
- Automatic deployments from GitHub
- Easy scaling

### Vercel
- Analytics dashboard
- Performance monitoring
- Automatic SSL

### Recommended Tools
- Sentry for error tracking
- LogRocket for session replay
- New Relic for APM

## Scaling Considerations

### When to Scale
- High traffic (>1000 concurrent users)
- Large file uploads
- Complex database queries
- Real-time features heavy load

### Scaling Options
- Upgrade Railway/Render plans
- Use CDN for static assets
- Implement caching (Redis)
- Database indexing
- Load balancing

## Security Best Practices for Production

1. Use strong, unique secrets
2. Enable HTTPS only
3. Implement rate limiting
4. Regular security updates
5. Monitor for suspicious activity
6. Backup database regularly
7. Use environment-specific configurations
8. Never commit secrets to git

## Cost Estimates

### Free Tier Options
- Railway: $5/month after trial
- Vercel: Free for hobby projects
- MongoDB Atlas: Free 512MB
- Cloudinary: Free 25GB storage
- SendGrid: Free 100 emails/day

### Production Estimate
- Backend: $5-20/month
- Frontend: $0-20/month
- Database: $0-57/month
- Total: $5-97/month for small to medium usage

## Support

For deployment issues:
- Check platform documentation
- Review logs in platform dashboard
- Test locally with production config
- Check environment variables are set correctly
