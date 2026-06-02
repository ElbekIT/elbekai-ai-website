# ELBEKAI Quick Start Guide

Get ELBEKAI running locally in 5 minutes.

## Installation

1. **Clone or download the project**
```bash
cd elbekai
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**
```bash
# Copy and edit .env.local
cp .env.local .env.local.backup

# Update with your Firebase credentials (or use defaults for local dev)
# The defaults in .env.local will work for development
```

4. **Start the development server**
```bash
pnpm dev
```

5. **Open in browser**
- Home: http://localhost:3000
- Admin: http://localhost:3000/admin/login

## Default Login Credentials

### User Login
- **Method**: Google OAuth (click "Continue with Google")
- **Note**: You'll get $10 free credits automatically

### Admin Login
- **URL**: http://localhost:3000/admin/login
- **Password**: `1313123`

## Quick Features to Try

### 1. User Dashboard
1. Click "Continue with Google"
2. You'll be redirected to `/dashboard`
3. See your credits and level

### 2. Chat with AI
1. Go to `/chat`
2. Type a message (max 100 words)
3. See the AI response
4. Cost: 1 credit per message

### 3. Play the Game
1. Go to `/game`
2. Select difficulty (2-9 boxes)
3. Click "Start Game"
4. Find the correct box
5. Earn credits!

### 4. Premium Store
1. Go to `/store`
2. Select a package
3. Upload a receipt image
4. Admin reviews and approves

### 5. Admin Panel
1. Go to `/admin/login`
2. Enter password: `1313123`
3. See dashboard with user stats
4. Review and approve payments
5. Send broadcasts to users
6. Manage users

## Project Structure Overview

```
app/                    # Pages and API routes
├── layout.tsx         # Root layout
├── page.tsx           # Home/login page
├── dashboard/         # User dashboard
├── chat/              # Chat interface
├── store/             # Premium store
├── game/              # Game
├── admin/             # Admin pages
└── api/               # API endpoints

components/            # Reusable components
├── Navbar.tsx         # Top navigation
├── AuthGuard.tsx      # Protected routes
├── ChatMessage.tsx    # Chat UI
├── GameBox.tsx        # Game UI
└── providers.tsx      # App context

lib/                   # Utilities
├── firebase.ts        # Firebase setup
├── auth.ts           # Auth functions
├── credits.ts        # Credit logic
├── ai-mock.ts        # AI responses
└── types.ts          # TypeScript types
```

## Common Tasks

### View Dev Console Errors
```bash
# Check browser console (F12 → Console tab)
# Or check terminal where `pnpm dev` is running
```

### Edit Home Page
File: `/app/page.tsx`

### Edit Chat Page
File: `/app/chat/page.tsx`

### Edit Game Logic
File: `/app/game/page.tsx`

### Add New API Endpoint
```bash
# Create file: /app/api/my-endpoint/route.ts
# Add your handler logic
```

### Change Colors/Theme
File: `/tailwind.config.ts` or `/app/globals.css`

## Testing Checklist

- [ ] Home page loads
- [ ] Can continue with Google
- [ ] Dashboard shows credits
- [ ] Can send chat message
- [ ] Can play game and submit score
- [ ] Can view store
- [ ] Admin login with password works
- [ ] Admin can view users

## Troubleshooting

### "Firebase connection failed"
- Check `.env.local` has correct credentials
- Firebase might need emulators enabled (dev only)
- Check network tab in browser console

### "Button doesn't work"
- Check browser console (F12)
- Look for JavaScript errors
- Refresh page

### "Can't login with Google"
- Make sure Google OAuth is enabled in Firebase
- Check `.env.local` has correct Firebase config

### "Credits not updating"
- Check Firestore database in Firebase Console
- Ensure user document exists
- Check API response in Network tab

## Useful Commands

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm start

# Lint code
pnpm lint

# Type check
pnpm tsc

# Format code
pnpm format
```

## Next Steps

1. **Deploy to Vercel**: See `DEPLOYMENT.md`
2. **Customize**: Edit pages and components
3. **Upgrade AI**: Replace mock AI with real API
4. **Add Features**: Create new pages and APIs
5. **Secure Admin**: Hash admin password in production

## Documentation

- **Full README**: `README.md`
- **Deployment Guide**: `DEPLOYMENT.md`
- **Firebase Docs**: https://firebase.google.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

## Support

For questions about ELBEKAI:
- Check `README.md` for detailed docs
- Review code comments
- Check TypeScript type definitions

For framework issues:
- Next.js: https://github.com/vercel/next.js/discussions
- Firebase: https://stackoverflow.com/questions/tagged/firebase

---

**Ready to start?** Run `pnpm dev` and open http://localhost:3000 🚀
