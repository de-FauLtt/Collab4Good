# Environment Variables Setup Guide

This guide will help you set up all the required environment variables for the CollabForGood NGO Resource Sharing Platform.

## Server Environment Variables (.env)

Create a `.env` file in the `server` directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/collabforgood
# For production, use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/collabforgood?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Cloudinary Configuration (for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Email Configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
# Note: For Gmail, use an App Password instead of your regular password
# Generate one at: https://myaccount.google.com/apppasswords

# Client Configuration
CLIENT_URL=http://localhost:5173
# For production, use your deployed frontend URL:
# CLIENT_URL=https://your-frontend-domain.com

# Admin Credentials (for initial admin setup)
ADMIN_EMAIL=admin@collabforgood.com
ADMIN_PASSWORD=secure_admin_password_change_this
```

## Client Environment Variables (.env)

Create a `.env` file in the `client` directory with the following variable:

```env
VITE_API_URL=http://localhost:5000
# For production, use your deployed backend URL:
# VITE_API_URL=https://your-backend-domain.com
```

## Detailed Configuration Instructions

### MongoDB Setup

**Local Development:**
1. Install MongoDB locally or use MongoDB Compass
2. The default connection string is: `mongodb://localhost:27017/collabforgood`

**Production (MongoDB Atlas):**
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user with read/write permissions
4. Whitelist your IP address (or use 0.0.0.0/0 for all IPs)
5. Get your connection string and replace in `.env`

### Cloudinary Setup (for File Uploads)

1. Create a free account at https://cloudinary.com
2. Navigate to Dashboard → Settings → API Keys
3. Copy the following values to your `.env`:
   - Cloud name
   - API Key
   - API Secret

### Email Setup (for Notifications)

**Gmail Setup:**
1. Enable 2-Factor Authentication on your Google Account
2. Go to Google Account → Security → App Passwords
3. Generate a new App Password for "Mail"
4. Use this App Password in the `EMAIL_PASSWORD` field

**Alternative SMTP Providers:**
- SendGrid (recommended for production)
- Mailgun
- AWS SES

### JWT Secret

Generate a secure random string for JWT_SECRET:
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or use an online generator
```

## Security Best Practices

1. **Never commit `.env` files to version control**
2. Use different values for development and production
3. Rotate secrets regularly
4. Use strong, unique passwords
5. Enable IP whitelisting for database access in production

## Testing Your Setup

After setting up environment variables:

1. Start the server:
```bash
cd server
npm install
npm run dev
```

2. Start the client:
```bash
cd client
npm install
npm run dev
```

3. Test the API:
```bash
curl http://localhost:5000/api/ping
```

Expected response:
```json
{
  "message": "pong"
}
```

## Troubleshooting

**MongoDB Connection Issues:**
- Ensure MongoDB is running locally
- Check connection string format
- Verify IP whitelisting for Atlas

**Email Not Sending:**
- Verify SMTP credentials
- Check if App Password is correct (for Gmail)
- Ensure port 587 is not blocked by firewall

**Cloudinary Upload Issues:**
- Verify API credentials
- Check cloud name is correct
- Ensure file size limits are respected (max 10MB)
