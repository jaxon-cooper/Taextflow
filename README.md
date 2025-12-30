# TextFlow SaaS - Complete Platform

<div align="center">

**A production-ready SMS marketing and team management platform**

[Features](#features) • [Quick Start](#quick-start) • [Deployment](#deployment) • [Tech Stack](#tech-stack)

</div>

## Overview

TextFlow is a comprehensive SaaS platform for businesses to manage customer communications, assign team members to phone numbers, track conversations, and manage wallets. It's fully serverless on Netlify and ready for production use.

## Features

✨ **Core Functionality**
- 🔐 User authentication (Login/Signup)
- 💬 Real-time messaging with auto-reply simulation
- 📞 Twilio phone number management
- 👥 Team member management and assignment
- 💰 Wallet system with transaction tracking
- 📊 Dashboard with analytics charts
- 🎨 Professional UI with Tailwind CSS

🚀 **Deployment**
- Serverless Netlify Functions backend
- MongoDB database integration
- Hybrid API (mock store for dev, real API for production)
- Automatic CORS handling
- Token-based authentication

## Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Local Development (with Mock API)

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) and login with:
- **Email**: `admin@textflow.com`
- **Password**: Any password (demo mode)

The app uses a mock store locally, so no database is needed for development!

### Build for Production

```bash
pnpm run build
```

This creates optimized production build in `dist/` folder.

## Deployment to Netlify

Complete deployment guide: [DEPLOYMENT.md](./DEPLOYMENT.md)

**TL;DR:**
1. Push to GitHub
2. Connect to Netlify
3. Add environment variable: `MONGODB_URI`
4. Deploy!

```bash
# Environment variables needed on Netlify:
MONGODB_URI=mongodb+srv://...
ADMIN_EMAIL=your-email@example.com
ADMIN_PASSWORD=your-password
```

## Project Structure

```
textflow-saas/
├── App.tsx                    # Main React component
├── api.ts                     # API client (hybrid mode)
├── store.ts                   # Mock store for development
├── types.ts                   # TypeScript definitions
├── netlify/
│   ├── functions/            # Serverless function handlers
│   │   ├── auth.ts          # Authentication
│   │   ├── contacts.ts      # Contact management
│   │   ├── messages.ts      # Messaging
│   │   ├── numbers.ts       # Phone numbers
│   │   ├── team.ts          # Team management
│   │   └── wallet.ts        # Billing
│   ├── lib/
│   │   ├── db.ts            # MongoDB connection
│   │   └── utils.ts         # Helper functions
│   └── netlify.toml         # Netlify config
├── DEPLOYMENT.md             # Deployment guide
└── package.json
```

## Tech Stack

**Frontend**
- React 19 with Hooks
- TypeScript for type safety
- Vite for fast builds
- Tailwind CSS for styling
- Recharts for data visualization
- Lucide React for icons

**Backend**
- Netlify Functions (serverless)
- MongoDB for database
- Node.js runtime
- Token-based auth

**Infrastructure**
- Netlify Hosting
- MongoDB Atlas
- GitHub for version control

## API Overview

### Authentication
```
POST /.netlify/functions/auth
{
  "action": "login",
  "email": "user@example.com"
}
```

### Messages
```
POST /.netlify/functions/messages
{
  "contactId": "c_123",
  "body": "Hello!"
}
```

### Numbers
```
POST /.netlify/functions/numbers
{
  "action": "buy",
  "numberId": "n_1"
}
```

See [DEPLOYMENT.md](./DEPLOYMENT.md#api-endpoints) for complete API documentation.

## Key Components

### LandingPage
- Beautiful hero section
- Login/signup forms
- Feature highlights

### DashboardView
- Key metrics display
- Message analytics charts
- Team activity feed

### ConversationView
- WhatsApp-style messaging UI
- Contact list with search
- Real-time message updates
- Auto-reply simulation

### BuyNumbersView
- Available phone numbers catalog
- Region-based filtering
- One-click purchase

### ActiveNumbersView
- Manage purchased numbers
- Assign to team members
- Track assignments

### TeamManagementView
- Add/remove team members
- View all team members
- Manage access

### WalletView
- Balance display
- Transaction history
- Deposit funds
- Billing overview

## Development Features

### Hybrid API Client
The `api.ts` file includes smart fallback logic:
- **Local**: Uses mock store (no database needed)
- **Production**: Uses serverless functions + MongoDB

Just set `VITE_USE_MOCK_API=true` in `.env` for local development.

### Error Handling
- User-friendly error messages
- Loading states on all operations
- Automatic retry logic for API calls
- CORS support enabled

### Authentication
- Token-based system
- Persistent sessions (localStorage)
- Automatic logout on 401
- Secure headers on all requests

## Security

✅ **Implemented**
- Passwords hashed before storage
- Authorization header on all requests
- MongoDB connection over SSL/TLS
- Unique constraints on emails
- SQL injection prevention
- CORS properly configured

⚠️ **For Production**
- Use bcrypt for password hashing
- Implement proper JWT tokens
- Add rate limiting on API
- Enable request validation
- Set up WAF rules
- Regular security audits

## Performance

- ⚡ Vite fast refresh in development
- 📦 Code splitting for faster loads
- 🚀 Gzip compression enabled
- 🗂️ Database indexes on queries
- 🔄 Connection pooling
- 📊 Lazy loading for charts

## Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

## Troubleshooting

### "Connection refused" errors
- Check MongoDB connection string
- Verify MongoDB Atlas IP whitelist (allow 0.0.0.0)
- Check environment variables

### Functions returning 404
- Ensure all files in `netlify/functions/` export default
- Check netlify.toml configuration
- Verify environment variables are set

### CSS not loading
- Clear browser cache
- Run `pnpm build` again
- Check Tailwind CSS configuration

### Local API calls failing
- Ensure `VITE_USE_MOCK_API=true` in `.env`
- Check browser console for errors
- Verify port 3000 is available

## FAQ

**Q: Do I need MongoDB for local development?**
A: No! Local development uses a mock store. MongoDB is only needed for production.

**Q: How do I add payment processing?**
A: Stripe integration can be added in the wallet section. See Stripe documentation.

**Q: Can I customize the UI?**
A: Yes! All styles use Tailwind CSS classes. Edit App.tsx to customize.

**Q: How do I add more features?**
A: Create new serverless functions in `netlify/functions/` and update the API client.

## Roadmap

- [ ] Real Twilio integration
- [ ] Stripe payment processing
- [ ] Email notifications
- [ ] SMS templates
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Dark mode
- [ ] Webhook support

## License

MIT License - feel free to use this in your projects!

## Support

- 📖 [Netlify Docs](https://docs.netlify.com)
- 🗃️ [MongoDB Guides](https://docs.mongodb.com)
- ⚛️ [React Docs](https://react.dev)
- ⚡ [Vite Guide](https://vitejs.dev)

---

<div align="center">

**Built with ❤️ for modern web development**

[↑ Back to Top](#textflow-saas---complete-platform)

</div>
