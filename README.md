# CollabForGood - NGO Resource Sharing Platform

A comprehensive MERN stack platform that enables NGOs to share resources, connect with each other, and maximize their social impact through resource exchange.

## Features

- **NGO Registration & Verification**: Complete registration with document upload and admin verification
- **Resource Management**: List, edit, and manage resources with photos, categories, and exchange types
- **Wishlist System**: Post needs and recurring requirements
- **Smart Matching**: AI-powered suggestions based on your wishlist
- **Search & Discovery**: Advanced search with filters and radius-based location search
- **Exchange System**: Complete request flow with accept/reject/counter-offer
- **Real-time Chat**: In-platform messaging between NGOs
- **Email Notifications**: Automated email alerts for requests and updates
- **Rating & Review**: Build trust through peer reviews
- **Dashboards**: NGO and Admin dashboards for analytics and management

## Tech Stack

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT Authentication
- Socket.io for real-time chat
- Nodemailer for email notifications
- Multer + Cloudinary for file uploads

### Frontend
- React 19 with Vite
- Tailwind CSS for styling
- React Router for navigation
- Socket.io-client for real-time features

## Project Structure

```
CollabForGood/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React Context (Auth)
│   │   ├── pages/         # Page components
│   │   └── main.jsx       # Entry point
│   └── package.json
├── server/                # Express backend
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Custom middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Utility functions
│   │   └── index.js       # Server entry point
│   └── package.json
└── ENV_SETUP_GUIDE.md     # Environment variables guide
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd CollabForGood
```

### 2. Install dependencies

**Server:**
```bash
cd server
npm install
```

**Client:**
```bash
cd client
npm install
```

### 3. Set up environment variables

Follow the detailed guide in [ENV_SETUP_GUIDE.md](./ENV_SETUP_GUIDE.md) to configure:

- Server: Create `server/.env`
- Client: Create `client/.env`

### 4. Start MongoDB

**Local MongoDB:**
```bash
# Make sure MongoDB is running
mongod
```

**MongoDB Atlas:**
- No local setup needed
- Just configure the connection string in `.env`

### 5. Run the application

**Start the server:**
```bash
cd server
npm run dev
```

**Start the client:**
```bash
cd client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new NGO
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Admin
- `GET /api/admin/pending-verifications` - Get pending verifications
- `PUT /api/admin/approve/:id` - Approve NGO
- `PUT /api/admin/reject/:id` - Reject NGO
- `GET /api/admin/analytics` - Get platform analytics

### Resources
- `POST /api/resources` - Create resource listing
- `GET /api/resources` - Get all resources (with filters)
- `GET /api/resources/:id` - Get single resource
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource
- `GET /api/resources/my/resources` - Get my resources
- `PUT /api/resources/:id/availability` - Update availability
- `POST /api/resources/:id/photos` - Upload photos

### Wishlist
- `POST /api/wishlist` - Create wishlist item
- `GET /api/wishlist` - Get all wishlist items
- `GET /api/wishlist/my` - Get my wishlist items
- `PUT /api/wishlist/:id` - Update wishlist item
- `DELETE /api/wishlist/:id` - Delete wishlist item

### Exchange
- `POST /api/exchange/request` - Send exchange request
- `GET /api/exchange/received` - Get received requests
- `GET /api/exchange/sent` - Get sent requests
- `PUT /api/exchange/:id/accept` - Accept request
- `PUT /api/exchange/:id/reject` - Reject request
- `PUT /api/exchange/:id/counter` - Counter offer
- `PUT /api/exchange/:id/accept-counter` - Accept counter offer
- `PUT /api/exchange/:id/schedule` - Schedule pickup
- `PUT /api/exchange/:id/confirm` - Confirm handover
- `PUT /api/exchange/:id/cancel` - Cancel request

### Chat
- `GET /api/chat` - Get all chats
- `POST /api/chat` - Create chat
- `GET /api/chat/:id` - Get chat with messages
- `POST /api/chat/:id/message` - Send message
- `PUT /api/chat/:id/read` - Mark as read

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/user/:userId` - Get user reviews

## User Roles

### NGO User
- Register and manage profile
- List resources and manage wishlist
- Send and respond to exchange requests
- Chat with other NGOs
- Leave reviews

### Admin
- Approve/reject NGO registrations
- View platform analytics
- Send broadcast messages
- Manage all platform data

## Development

### Adding New Features

1. Create model in `server/src/models/`
2. Create controller in `server/src/controllers/`
3. Create routes in `server/src/routes/`
4. Add routes to `server/src/index.js`
5. Create React component in `client/src/pages/`
6. Add route to `client/src/App.jsx`

### Code Style

- Use ES6+ syntax
- Follow existing naming conventions
- Add comments for complex logic
- Keep components modular and reusable

## Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions for:
- Railway (recommended for backend)
- Vercel (recommended for frontend)
- Render
- Alternative platforms

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on GitHub or contact the development team.