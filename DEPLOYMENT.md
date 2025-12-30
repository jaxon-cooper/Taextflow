# TextFlow SaaS - Netlify Deployment Guide

## Overview

This project is a complete serverless SaaS application built with React, TypeScript, and Netlify Functions. It includes:

- **Frontend**: React + Vite
- **Backend**: Netlify Serverless Functions
- **Database**: MongoDB (Atlas)
- **Authentication**: Token-based authentication
- **Real-time Features**: Message polling system

## Project Structure

```
├── App.tsx                          # Main React application
├── api.ts                           # API client (hybrid mode)
├── store.ts                         # Mock store (for local development)
├── types.ts                         # TypeScript type definitions
├── netlify/
│   ├── functions/
│   │   ├── auth.ts                 # Authentication endpoints
│   │   ├── contacts.ts             # Contact management
│   │   ├── messages.ts             # Messaging system
│   │   ├── numbers.ts              # Twilio numbers management
│   │   ├── team.ts                 # Team member management
│   │   └── wallet.ts               # Wallet & billing
│   ├── lib/
│   │   ├── db.ts                   # MongoDB connection
│   │   └── utils.ts                # Utility functions
│   └── netlify.toml               # Netlify configuration
└── vite.config.ts                 # Vite build configuration
```

## Local Development

### Prerequisites

- Node.js (v18+)
- pnpm or npm
- MongoDB Atlas account

### Setup

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Set environment variables**:
   The `.env` file is already configured for local development using the mock store.
   ```bash
   VITE_USE_MOCK_API=true  # Uses mock store locally
   ```

3. **Start development server**:
   ```bash
   pnpm dev
   ```

4. **Test the application**:
   - Navigate to `http://localhost:3000`
   - Login with: `admin@textflow.com`
   - Try creating new contacts, sending messages, buying numbers, etc.

## Production Deployment to Netlify

### Prerequisites

- Netlify account
- GitHub repository (for continuous deployment)
- MongoDB Atlas cluster with connection string

### Step 1: Prepare MongoDB

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster or use existing one
3. Get your connection string
4. Keep it secure - you'll need it for environment variables

### Step 2: Connect to Netlify

1. **Push code to GitHub**:
   ```bash
   git add .
   git commit -m "Add serverless functions and deployment"
   git push origin main
   ```

2. **Connect repository to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Select your GitHub repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

### Step 3: Configure Environment Variables

In Netlify Site Settings → Environment:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
ADMIN_EMAIL=connectlify@gmail.com
ADMIN_PASSWORD=Hammad1992@@
```

**Important**: Never commit secrets to GitHub. Always use Netlify's environment variables.

### Step 4: Deploy

- Push changes to main branch (Netlify will auto-deploy)
- Or manually trigger deployment from Netlify dashboard
- Your app will be live at `your-site.netlify.app`

## API Endpoints

All endpoints are accessible at `/.netlify/functions/{functionName}`

### Authentication (`/auth`)
- **POST /auth**: Login or Signup
  ```json
  {
    "action": "login" | "signup",
    "email": "user@example.com",
    "name": "User Name", // for signup
    "password": "password" // optional
  }
  ```

### Contacts (`/contacts`)
- **GET**: Get all contacts
- **POST**: Create contact
- **PUT**: Update contact
- **DELETE**: Delete contact

### Messages (`/messages`)
- **GET**: Get messages for contact
- **POST**: Send message

### Numbers (`/numbers`)
- **GET**: Get user's numbers
- **GET?available=true**: Get available numbers
- **POST**: Buy number
- **PUT**: Assign number to team member

### Team (`/team`)
- **GET**: Get team members
- **POST**: Create team member
- **DELETE**: Delete team member

### Wallet (`/wallet`)
- **GET**: Get transactions
- **GET?balance=true**: Get wallet balance
- **POST**: Deposit funds

## Features

### ✅ Implemented
- User authentication (login/signup)
- Contact management
- Real-time messaging with auto-reply
- Phone number purchasing and assignment
- Team member management
- Wallet and billing system
- Dashboard with analytics
- Professional UI with Tailwind CSS

### 🚀 Working Modes
- **Local Development**: Uses mock store (no MongoDB needed)
- **Production**: Uses MongoDB + Netlify Serverless Functions

## Key Technologies

- **React 19**: Latest React features
- **TypeScript**: Type-safe code
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first CSS
- **Recharts**: Data visualization
- **Lucide Icons**: Beautiful icons
- **MongoDB**: Document database
- **Netlify Functions**: Serverless backend

## Security Considerations

1. **Secrets Management**:
   - Use Netlify environment variables for secrets
   - Never commit `.env` file with production secrets
   - All API requests include authorization headers

2. **Password Handling**:
   - Passwords are hashed before storage
   - In production, use bcrypt or similar
   - Authentication tokens are stored in localStorage

3. **Database Security**:
   - MongoDB connection uses SSL/TLS
   - Indexes created for performance
   - Unique constraints on email fields

## Troubleshooting

### Build Errors
- Clear cache: `pnpm install --no-frozen-lockfile`
- Check Node version: `node --version` (should be v18+)

### Runtime Errors
- Check browser console for error messages
- Verify environment variables are set in Netlify
- Check function logs in Netlify dashboard

### MongoDB Connection Issues
- Verify connection string format
- Check IP whitelist in MongoDB Atlas (allow all: 0.0.0.0)
- Test connection locally first

## Performance Optimization

- Code splitting with dynamic imports
- Database indexes for common queries
- Connection pooling with MongoDB
- Gzip compression enabled
- CDN caching for static assets

## Next Steps

1. **Customize domain**: Connect your custom domain in Netlify settings
2. **Enable SSL**: Netlify provides free SSL certificates
3. **Set up monitoring**: Use Netlify Analytics and Sentry
4. **Scale database**: Upgrade MongoDB cluster as needed
5. **Add payment processing**: Integrate Stripe for real payments

## Support

For issues or questions:
- Check Netlify documentation: https://docs.netlify.com
- MongoDB guides: https://docs.mongodb.com
- React docs: https://react.dev
- Vite guide: https://vitejs.dev

---

**Deployed Application**: Ready for production on Netlify ✨
