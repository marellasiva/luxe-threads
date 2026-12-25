# Real User Authentication Setup Guide

This project now has **real user registration and login** with MongoDB, JWT tokens, and password hashing.

## ✅ What's New

- **Real Registration**: Users can create accounts with name, email, phone, and password
- **Real Login**: Users log in with email/password (passwords are hashed with bcrypt)
- **JWT Authentication**: Secure tokens stored in HTTP-only cookies
- **MongoDB Integration**: User data persists in MongoDB
- **Password Hashing**: Passwords never stored in plain text (bcryptjs)

## 🚀 Quick Setup (5 minutes)

### Step 1: Get MongoDB (Free)

**Option A: MongoDB Atlas (Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster (M0 tier - always free)
4. Click "Connect" → "Drivers" → Copy connection string
5. It looks like: `mongodb+srv://username:password@cluster.mongodb.net/myapp`

**Option B: Local MongoDB**
- Install MongoDB Community Edition: https://www.mongodb.com/try/download/community
- Start MongoDB service
- Use: `mongodb://localhost:27017/luxe-threads`

### Step 2: Update .env.local

Edit `.env.local` in the project root:

```env
MONGODB_URI=mongodb+srv://yourUsername:yourPassword@cluster.mongodb.net/luxe-threads
JWT_SECRET=generate-a-random-string-here
```

Replace:
- `yourUsername` and `yourPassword` with your MongoDB Atlas credentials
- `yourPassword` in the URL (if using special characters, URL-encode them)
- `JWT_SECRET` with any random string (e.g., use https://uuidonline.com/)

### Step 3: Start Dev Server

```bash
npm run dev
```

Visit http://localhost:3000/auth/register

## 🧪 Test It

### Create an Account
1. Go to http://localhost:3000/auth/register
2. Fill in: Name, Email, Phone (10 digits), Password (min 6 chars)
3. Check "I agree to terms"
4. Click "Create Account"

### Login
1. Go to http://localhost:3000/auth/login
2. Enter the email and password you just created
3. Click "Sign In"
4. You'll be redirected to your account page

## 📁 Files Changed

**New Files:**
- `/src/lib/mongodb.js` - MongoDB connection manager
- `/src/lib/models/User.js` - User data model with password hashing
- `/src/app/api/auth/register/route.js` - Registration endpoint
- `/src/app/api/auth/login/route.js` - Login endpoint
- `/src/app/api/auth/me/route.js` - Check auth status & logout
- `.env.local` - Environment configuration

**Updated Files:**
- `/src/app/auth/register/page.js` - Real registration form
- `/src/app/auth/login/page.js` - Real login form
- `.env.example` - Template for env variables

## 🔐 Security Notes

- Passwords are hashed using bcryptjs (bcrypt with 10 salt rounds)
- JWT tokens expire after 30 days
- Tokens stored in HTTP-only cookies (immune to XSS attacks)
- MONGODB_URI should never be committed (use .env.local, not .env.local in git)

## 🐛 Troubleshooting

**Error: "MONGODB_URI environment variable is not defined"**
- Make sure `.env.local` exists in project root
- Check that `MONGODB_URI=...` is set correctly
- Don't add quotes around the connection string

**Error: "Invalid credentials" when logging in**
- Make sure you created an account first at /auth/register
- Check that email and password are correct (case-sensitive for email)
- MongoDB must be running and accessible

**Error: "Email already registered"**
- That email is already in the database
- Use a different email or delete the account from MongoDB

## 📱 Next Steps

After setup, you can:
1. Add logout button in header (use `/api/auth/me` POST to clear token)
2. Display logged-in user info in header
3. Add password reset flow
4. Integrate with `/account/orders` to show purchase history
5. Add admin-only protection to `/admin` routes

## 🌐 Production Deployment

Before deploying:
1. Change `JWT_SECRET` to a strong random value
2. Use MongoDB Atlas (not local MongoDB)
3. Set `secure: true` for cookies in production (already done)
4. Add rate limiting to auth endpoints
5. Consider adding 2FA (two-factor authentication)

---

**Questions?** Check the auth route files for implementation details.
