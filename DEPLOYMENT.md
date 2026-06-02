# ELBEKAI Deployment Guide

Complete instructions for deploying ELBEKAI to production on Vercel.

## Prerequisites

1. **Vercel Account** - Sign up at [vercel.com](https://vercel.com)
2. **Firebase Project** - Create at [firebase.google.com](https://firebase.google.com)
3. **GitHub Account** - For version control and CI/CD

## Step 1: Firebase Setup

### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Name: `elbekai` (or your preferred name)
4. Enable Google Analytics (optional)
5. Click "Create project"

### Enable Services

#### Authentication
1. Go to **Build** → **Authentication**
2. Click "Get started"
3. Select **Google** as sign-in method
4. Add your domain to authorized redirect URIs:
   - Add `https://yourdomain.com`
   - Add `http://localhost:3000` (for development)
5. Save

#### Firestore Database
1. Go to **Build** → **Firestore Database**
2. Click "Create database"
3. Start in **Production mode**
4. Choose region closest to you
5. Create

#### Cloud Storage
1. Go to **Build** → **Storage**
2. Click "Get started"
3. Choose location (same as Firestore recommended)
4. Create

### Get Credentials

1. Go to **Project Settings** (gear icon)
2. Click **Service Accounts**
3. Select **Node.js** and click "Generate new private key"
4. Save the JSON file securely
5. Go back to **General** tab
6. Copy the following from "Your apps" section:
   - API Key
   - Auth Domain
   - Project ID
   - Storage Bucket
   - Messaging Sender ID
   - App ID

## Step 2: Configure Firestore Security Rules

1. Go to **Firestore Database** → **Rules**
2. Replace with the following rules:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own profile
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
      allow read: if request.auth != null && request.auth.uid != uid;
    }

    // Chat messages - users can read only their own
    match /chat_messages/{messageId} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }

    // Payments - users can create and read their own
    match /payments/{paymentId} {
      allow create, read: if request.auth.uid == request.resource.data.userId;
    }

    // Game scores - users can create and read their own
    match /gameScores/{scoreId} {
      allow create, read: if request.auth.uid == request.resource.data.userId;
    }

    // Credit history - users can read their own
    match /creditHistory/{historyId} {
      allow read: if request.auth.uid == resource.data.userId;
    }

    // Notifications - users can read their own
    match /notifications/{notificationId} {
      allow read, update: if request.auth.uid == resource.data.userId;
    }

    // Admin functions - require custom token validation
    match /adminLogs/{logId} {
      allow read: if false; // Restrict in console
    }
  }
}
```

3. Click "Publish"

## Step 3: GitHub Setup

1. Create a new GitHub repository
2. Clone it locally
3. Copy all ELBEKAI files into the repository
4. Commit and push:

```bash
git add .
git commit -m "Initial ELBEKAI setup"
git push origin main
```

## Step 4: Deploy to Vercel

### Option A: Using Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `pnpm build`
   - **Output Directory**: `.next`

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts to link to your GitHub repo
```

## Step 5: Add Environment Variables

In **Vercel Dashboard** → **Project Settings** → **Environment Variables**:

Add the following (from your Firebase credentials):

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

**Note**: `NEXT_PUBLIC_` prefix means these are public variables (safe to expose in frontend)

## Step 6: Update Firebase OAuth

1. Go to **Firebase Console** → **Project Settings** → **Authentication** → **Settings**
2. Update **Authorized domains**:
   - Remove `localhost`
   - Add your Vercel domain: `your-project.vercel.app`
   - Add any custom domain you're using

## Step 7: Configure Custom Domain (Optional)

### In Vercel

1. Go to **Project Settings** → **Domains**
2. Click "Add Domain"
3. Enter your domain
4. Follow DNS configuration instructions

### In Firebase

1. Add your custom domain to authorized redirect URIs in Firebase Authentication
2. Add to Firestore authorized domains in Security Rules

## Step 8: Production Checklist

- [ ] Firebase credentials are correct
- [ ] Environment variables are set in Vercel
- [ ] Custom domain configured (if using one)
- [ ] Google OAuth properly configured
- [ ] Firestore Security Rules deployed
- [ ] Cloud Storage rules configured
- [ ] Test login with Google
- [ ] Test credit purchase flow
- [ ] Test game submission
- [ ] Admin login works with password

## Important Security Updates for Production

### 1. Change Admin Password

Replace hardcoded password in `/app/api/admin/login/route.ts`:

```typescript
// ❌ Current (INSECURE)
const ADMIN_PASSWORD = '1313123';

// ✅ Better (but still not ideal)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';

// ✅ Best (use JWT tokens)
// Implement proper JWT authentication
```

Add to Vercel environment variables:
```
ADMIN_PASSWORD=your_secure_password_here
```

### 2. Implement HTTPS

Vercel automatically provides HTTPS. Ensure all external services use HTTPS URLs.

### 3. Firebase Rules

The security rules above restrict direct database access. Keep them strict!

### 4. Rate Limiting

Current rate limiting is per-user per-window. Consider implementing:
- IP-based rate limiting (Vercel's built-in headers)
- Cloudflare or similar DDoS protection

## Monitoring & Maintenance

### Firebase Console Checks

- Monitor **Firestore Database** usage
- Check **Storage** for receipt uploads
- Review **Authentication** sign-ins
- Check **Functions** if you add any

### Vercel Analytics

- Monitor **Web Vitals**
- Check **Build times**
- Review **Deployment logs**
- Monitor **CPU usage**

### Common Issues

#### Firebase Authentication Not Working
- Check authorized domains in Firebase
- Verify environment variables in Vercel
- Check browser console for CORS errors

#### Slow Firestore Queries
- Add composite indexes (Firestore will suggest)
- Limit query results
- Use pagination

#### Storage Upload Fails
- Check Cloud Storage bucket permissions
- Verify file size limits
- Check CORS configuration

## Scaling for Production

### Database Optimization

1. **Add Firestore Indexes**
   - Go to **Firestore** → **Indexes**
   - Create indexes for frequently queried fields

2. **Archive Old Data**
   - Implement data cleanup for old notifications
   - Archive old game scores

### Performance

1. **Enable Caching**
   - Use Next.js ISR (Incremental Static Regeneration)
   - Cache Firebase queries with SWR

2. **Database Read/Write Limits**
   - Firestore: 50,000 reads/day free
   - Monitor usage and set up billing alerts

### Backup & Recovery

1. Enable **Firestore Backup**:
   - Go to **Firestore** → **Backups**
   - Enable automatic daily backups

2. Export data regularly:
```bash
gcloud firestore export gs://your-bucket/backup
```

## Support & Issues

For issues with:
- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Firebase**: [firebase.google.com/support](https://firebase.google.com/support)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)

## Rollback Plan

If deployment fails:

1. Vercel automatically keeps previous builds
2. Go to **Deployments** → Select previous build
3. Click "Promote to Production"

## Costs

### Estimated Monthly Costs (Free Tier):

- **Vercel**: $0-20 (unlimited builds, $20/month for Pro)
- **Firebase**:
  - Firestore: $0-1 (free tier: 50k reads/day)
  - Storage: $0 (free tier: 5GB)
  - Authentication: $0 (free)

### Upgrade to paid when:
- Firestore reads exceed 50,000/day
- Storage exceeds 5GB
- Need higher security rules

---

**Deployment is complete!** Your ELBEKAI platform is now live at `https://your-project.vercel.app`
