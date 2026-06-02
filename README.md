# ELBEKAI - Advanced AI Chat Platform

A full-stack AI chat platform with credit-based system, premium packages, game mechanics, and admin management. Built with Next.js 15, TypeScript, Tailwind CSS, and Firebase.

## 🚀 Features

### User Features
- **Advanced AI Chat**: Talk to an AI assistant with intelligent responses
- **Credit System**: Pay-per-message model ($1 per message) with free $10 starter credits
- **Premium Packages**: Daily, Weekly, Monthly, and Yearly plans
- **Game System**: Ball-in-box game to earn credits (10 points = $3)
- **User Dashboard**: View credits, level, and account statistics
- **Dark/Light Mode**: Full theme support

### Admin Features
- **Admin Dashboard**: Overview of users, payments, and platform metrics
- **Payment Review**: Approve or reject user payment submissions with receipt verification
- **User Management**: View, block, and manage users
- **Broadcast Notifications**: Send messages to all users
- **Admin Logs**: Track all admin actions and user activity

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Firebase Firestore
- **Authentication**: Firebase Authentication (Google OAuth)
- **File Storage**: Firebase Storage (for receipts)
- **State Management**: React Context + SWR
- **Hosting**: Vercel (recommended)

## 📋 Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx                 # Root layout with providers
│   ├── page.tsx                   # Home/Login page
│   ├── dashboard/                 # User dashboard
│   ├── chat/                      # Chat interface
│   ├── store/                     # Credit store/premium packages
│   ├── game/                      # Ball-in-box game
│   ├── about/                     # About page with terms & privacy
│   ├── admin/
│   │   ├── login/                 # Admin login
│   │   └── panel/
│   │       ├── index.tsx          # Admin dashboard
│   │       ├── users/             # User management
│   │       ├── payments/          # Payment review
│   │       └── notifications/     # Broadcast messages
│   └── api/
│       ├── chat/                  # Chat message processing
│       ├── game/                  # Game score submission
│       ├── payments/              # Payment upload
│       ├── admin/                 # Admin endpoints
│       └── notifications/         # Notification retrieval
├── components/
│   ├── AuthGuard.tsx              # Protected route wrapper
│   ├── AdminGuard.tsx             # Admin route wrapper
│   ├── Navbar.tsx                 # Top navigation
│   ├── ThemeToggle.tsx            # Dark/light mode toggle
│   ├── ChatMessage.tsx            # Chat message display
│   ├── GameBox.tsx                # Game box component
│   └── providers.tsx              # App providers (auth context)
├── lib/
│   ├── firebase.ts                # Firebase client initialization
│   ├── auth.ts                    # Authentication utilities
│   ├── credits.ts                 # Credit system logic
│   ├── ai-mock.ts                 # Mock AI responses
│   ├── rate-limit.ts              # Rate limiting utility
│   └── types.ts                   # TypeScript type definitions
├── .env.local                     # Environment variables
└── tailwind.config.ts             # Tailwind configuration
```

## 🔐 Authentication

### User Authentication
- **Google OAuth**: One-click login with Google
- **Session Persistence**: Automatic session management
- **Protected Routes**: AuthGuard component for authenticated pages

### Admin Authentication
- **Admin Password**: Simple password-based login (1313123)
- **Token Storage**: localStorage-based token persistence
- **Admin Routes**: AdminGuard component for admin-only pages

## 💰 Credit System

### Initial Credits
- **New Users**: $10 free credits
- **After Google Signup**: Additional $5 bonus

### Cost Model
- **Chat Messages**: 1 credit per message
- **Game Rewards**: 10 points = $3 credits
- **Premium Plans**:
  - Daily: 10 credits for $2
  - Weekly: 50 credits for $8
  - Monthly: 150 credits for $20
  - Yearly: 1,200 credits for $100

### Payment Process
1. User selects a premium package
2. Uploads payment receipt (JPEG, PNG, or PDF)
3. Admin reviews and approves/rejects within 24 hours
4. Approved credits are automatically added
5. User is notified of the outcome

## 🎮 Game System

### Ball-in-Box Game
- **Objective**: Find the box containing the ball
- **Difficulty**: Select 2-9 boxes for varying difficulty
- **Rewards**: 
  - Won: Full points
  - Lost: Half points
  - Conversion: 10 points = $3 credits

### Level Progression
- **Levels**: Start at Level 1, progress by earning XP
- **Speed**: Movement animation increases with level
- **Difficulty Scaling**: More boxes available at higher levels

## 🔧 Environment Variables

Create a `.env.local` file with the following:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Admin Settings
ADMIN_PASSWORD_HASH=your_hashed_password
ADMIN_SECRET_KEY=your_secret_key

# Application Settings
NEXT_PUBLIC_APP_NAME=ELBEKAI
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- Firebase project (for production)

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd elbekai
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
# Edit .env.local with your Firebase credentials
```

4. Start the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Admin Access

1. Navigate to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Enter password: `1313123`
3. You'll have access to the admin dashboard

## 📱 Pages

### Public Pages
- `/` - Home page with login
- `/about` - About and legal information
- `/admin/login` - Admin login

### Protected Pages (Requires Authentication)
- `/dashboard` - User dashboard with statistics
- `/chat` - AI chat interface
- `/store` - Premium packages and credit purchase
- `/game` - Ball-in-box game

### Admin Pages (Admin Only)
- `/admin/panel` - Admin dashboard
- `/admin/panel/users` - User management
- `/admin/panel/payments` - Payment review
- `/admin/panel/notifications` - Broadcast messages

## 🔒 Security Features

- **XSS Protection**: Built-in React protection
- **CSRF Protection**: Next.js built-in middleware
- **Rate Limiting**: Custom rate limiting on sensitive endpoints
- **Input Validation**: All inputs validated and sanitized
- **Firebase Security Rules**: Restrict direct database access
- **Admin Authentication**: Password-protected admin panel
- **Session Management**: Secure Firebase sessions

## 🎨 Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Dark Mode**: Full dark mode support via CSS variables
- **Responsive Design**: Mobile-first approach
- **Glassmorphism Effects**: Modern UI with glassmorphism

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Set environment variables in Vercel settings
4. Deploy with a single click

### Firebase Setup for Production

1. Create a Firebase project
2. Enable Firestore Database
3. Enable Authentication (Google)
4. Create Firebase Storage bucket
5. Update `.env.local` with production credentials

## 📊 Database Schema

### Collections

**users**
- uid (string) - User ID
- email (string) - User email
- displayName (string) - Display name
- credits (number) - Available credits
- level (number) - User level
- xp (number) - Experience points
- isPremium (boolean) - Premium status
- isBlocked (boolean) - Blocked status

**payments**
- userId (string) - User ID
- amount (number) - Payment amount
- credits (number) - Credits purchased
- status (string) - pending/approved/rejected
- receiptUrl (string) - Receipt image URL
- createdAt (string) - Submission date

**chat_messages**
- userId (string) - User ID
- message (string) - User message
- response (string) - AI response
- costInCredits (number) - Cost in credits
- timestamp (string) - Message time

**gameScores**
- userId (string) - User ID
- score (number) - Game score
- pointsEarned (number) - Points earned
- creditsAwarded (number) - Credits awarded
- difficulty (number) - Number of boxes
- timestamp (string) - Game time

**notifications**
- userId (string) - User ID
- message (string) - Notification message
- createdAt (string) - Creation time
- readAt (string) - Read time (optional)

## 🐛 Troubleshooting

### Firebase Connection Issues
- Verify `.env.local` has correct credentials
- Check Firebase project permissions
- Ensure Firestore Database is created

### Authentication Issues
- Clear browser cache and cookies
- Check Firebase console for auth method setup
- Verify Google OAuth consent screen

### Rate Limiting
- Errors mean too many requests in short time
- Wait a minute before retrying
- Check console for rate limit details

## 📝 Notes

- **Mock AI**: Currently uses mock AI responses. Upgrade to real AI SDK later
- **Manual Payments**: Uses receipt upload, not real payment processing
- **Admin Password**: Change hardcoded password in production
- **Security**: This is a demo. Implement additional security for production

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

Built with v0 by Vercel

## 👤 Creator

**Elbek Qoriyev**  
Web Developer & Cybersecurity Specialist

---

**Status**: ✅ Ready for Vercel Deployment
