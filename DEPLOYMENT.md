# Blur-Syc Deployment Guide

## Prerequisites
1. Firebase project set up with Firestore and Authentication enabled
2. Vercel account (free tier works fine)
3. Git repository (optional but recommended)

## Step 1: Environment Variables

Create a `.env` file in the project root (copy from `.env.example`):

```bash
cp .env.example .env
```

Fill in your Firebase configuration values from the Firebase Console:
- Go to Project Settings > General
- Scroll to "Your apps" section
- Copy the config values

## Step 2: Test Production Build Locally

```bash
npm run build
npm run preview
```

Visit `http://localhost:4173` to test the production build.

## Step 3: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

4. Add environment variables in Vercel dashboard:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add all `VITE_*` variables from your `.env` file

### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your Git repository (or upload files)
4. Configure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add environment variables
6. Click "Deploy"

## Step 4: Configure Firebase for Production

Update Firebase security rules to allow your production domain:

```javascript
// Firestore Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Posts are public but require auth to write
    match /posts/{postId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.authorId;
    }
    
    // Requests
    match /requests/{requestId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
  }
}
```

## Step 5: Post-Deployment Checklist

- [ ] Test authentication flow
- [ ] Verify Firestore reads/writes work
- [ ] Test geolocation permissions
- [ ] Check all pages load correctly
- [ ] Test on mobile device
- [ ] Verify environment variables are set
- [ ] Check browser console for errors

## Troubleshooting

### Build Fails
- Check Node.js version (should be 18+)
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for TypeScript/linting errors

### Firebase Connection Issues
- Verify all environment variables are set in Vercel
- Check Firebase project is in production mode
- Ensure Firestore indexes are created

### Routing Issues (404 on refresh)
- Verify `vercel.json` has correct rewrite rules
- Check that SPA fallback is configured

## Custom Domain (Optional)

1. Go to Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Wait for SSL certificate provisioning

---

**Your app will be live at:** `https://your-project-name.vercel.app`
