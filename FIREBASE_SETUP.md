# 🔥 Firebase Setup - Quick Start

## Current Status

✅ Firebase packages installed
✅ AuthProvider integrated into App.jsx
✅ Configuration files created
⏳ **Waiting for Firebase project setup**

---

## ⚡ What You Need To Do (5-10 minutes)

### Step 1: Create Firebase Project

1. Go to **https://console.firebase.google.com/**
2. Click **"Add project"**
3. Name it: `blur-syc`
4. Disable Google Analytics (optional)
5. Click **"Create project"**

### Step 2: Enable Required Services

#### A. Firestore Database
1. Click **"Firestore Database"** in left sidebar
2. Click **"Create database"**
3. Choose **"Start in production mode"**
4. Select location: `us-central` (or closest to you)
5. Click **"Enable"**

#### B. Authentication  
1. Click **"Authentication"** in left sidebar
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Click on **"Anonymous"**
5. Toggle **"Enable"**
6. Click **"Save"**

### Step 3: Get Your Config

1. Click the ⚙️ **Settings icon** (top left)
2. Go to **"Project settings"**
3. Scroll to **"Your apps"** section
4. Click the **`</>`** button (Web icon)
5. Register app with nickname: `Blur-Syc Web`
6. **COPY** the `firebaseConfig` object

It will look like this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "blur-syc-xxxxx.firebaseapp.com",
  projectId: "blur-syc-xxxxx",
  storageBucket: "blur-syc-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdefg"
};
```

### Step 4: Update Config File

1. **Open**: `src/config/firebase.js`
2. **Find** the `firebaseConfig` object (line ~16)
3. **Replace** the placeholder values with your actual values from Firebase Console
4. **Save** the file

### Step 5: Deploy Security Rules

1. In Firebase Console, go to **Firestore Database**
2. Click the **"Rules"** tab
3. **Delete** all existing content
4. **Copy/paste** the rules from `firebase_setup_guide.md` (Step 5)
5. Click **"Publish"**

### Step 6: Create Indexes

1. In Firestore, go to **"Indexes"** tab
2. Click **"Create index"**

**Index 1** - Posts:
- Collection ID: `posts`
- Field 1: `expiresAt` (Ascending)
- Field 2: `timestamp` (Descending)
- Query scope: Collection
- Click **"Create"**

**Index 2** - Leaderboard:
- Collection ID: `users`
- Field 1: `points` (Descending)
- Field 2: `username` (Ascending)
- Click **"Create"**

> Indexes take 1-3 minutes to build

---

## ✅ Test Firebase

After completing all steps:

```bash
# Restart dev server
npm run dev
```

Open http://localhost:5174/ and check:

1. **Browser Console** - Should see:
   - No Firebase errors
   - User logged in anonymously

2. **Firebase Console** - Check Authentication:
   - Should see 1 anonymous user

3. **Firebase Console** - Check Firestore:
   - Should see `users` collection
   - Should have 1 document with your profile

---

## 🎉 Next Steps (After Firebase Works)

Once Firebase is working, we can:

1. ✅ Add geolocation to posts
2. ✅ Enable real-time posts feed
3. ✅ Sync gamification data
4. ✅ Test location-based features

---

## 🆘 Need Help?

**Firebase config not working?**
- Make sure you copied ALL values from Firebase Console
- Check for syntax errors in `firebase.js`
- Verify project ID matches

**"Permission denied" errors?**
- Check security rules are published
- Verify anonymous auth is enabled

**Can't find Firebase Console?**
- Bookmark: https://console.firebase.google.com/

---

**Ready?** Complete the setup and let me know when Firebase config is updated!
