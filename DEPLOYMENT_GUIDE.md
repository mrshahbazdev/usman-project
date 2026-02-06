# HomeZaika Deployment Guide / ڈیپلائمنٹ گائیڈ

یہ گائیڈ آپ کو HomeZaika پروجیکٹ کو Railway (Backend) اور Vercel (Frontend) پر deploy کرنے میں مدد کرے گی۔

This guide will help you deploy the HomeZaika project with Backend on Railway and Frontend on Vercel.

---

## 📋 Prerequisites / ضروریات

1. **GitHub Account** - اپنا کوڈ GitHub پر push کریں
2. **Railway Account** - [railway.app](https://railway.app) پر sign up کریں
3. **Vercel Account** - [vercel.com](https://vercel.com) پر sign up کریں
4. **MongoDB Atlas Account** - [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) پر free cluster بنائیں

---

## 🗄️ Step 1: MongoDB Atlas Setup

### 1.1 Database بنائیں

1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) پر جائیں اور login کریں
2. **"Create a New Cluster"** پر کلک کریں
3. **Free Tier (M0)** select کریں
4. Region select کریں (قریب ترین region منتخب کریں)
5. **"Create Cluster"** پر کلک کریں

### 1.2 Database User بنائیں

1. **Database Access** پر جائیں (left sidebar میں)
2. **"Add New Database User"** پر کلک کریں
3. Username اور strong password بنائیں (یہ save کر لیں!)
4. **"Add User"** پر کلک کریں

### 1.3 Network Access Setup

1. **Network Access** پر جائیں (left sidebar میں)
2. **"Add IP Address"** پر کلک کریں
3. **"Allow Access from Anywhere"** select کریں (یا `0.0.0.0/0` enter کریں)
4. **"Confirm"** پر کلک کریں

### 1.4 Connection String حاصل کریں

1. **Database** section میں واپس جائیں
2. اپنے cluster پر **"Connect"** بٹن پر کلک کریں
3. **"Connect your application"** select کریں
4. **"Driver: Node.js"** اور **"Version: 4.1 or later"** select کریں
5. Connection string کو copy کریں، یہ اس طرح ہوگی:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. `<password>` کو اپنے actual password سے replace کریں
7. Database name add کریں: `...mongodb.net/homeziaka?retryWrites...`

---

## 🚂 Step 2: Backend Deployment on Railway

### 2.1 GitHub Repository Setup

1. اپنے پروجیکٹ کو GitHub پر push کریں:
   ```bash
   cd c:\Users\user\Downloads\HomeZaika-main\HomeZaika-main
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/HomeZaika.git
   git push -u origin main
   ```

### 2.2 Railway پر Deploy کریں

1. [Railway.app](https://railway.app) پر جائیں اور **GitHub سے login** کریں
2. **"New Project"** پر کلک کریں
3. **"Deploy from GitHub repo"** select کریں
4. اپنی **HomeZaika repository** select کریں
5. **Root Directory** کو `/backend` set کریں یا backend folder select کریں

### 2.3 Environment Variables Set کریں

Railway dashboard میں:

1. اپنی service پر کلک کریں
2. **"Variables"** tab پر جائیں
3. یہ variables add کریں:

```env
PORT=5020
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/homeziaka?retryWrites=true&w=majority
SESSION_SECRET=your_very_strong_random_secret_key_here_change_this
NODE_ENV=production
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

**Important Notes:**
- `MONGO_URI` میں اپنا MongoDB Atlas connection string paste کریں
- `SESSION_SECRET` کو ایک strong random string سے replace کریں (کم از کم 32 characters)
- Cloudinary variables optional ہیں (image uploads کے لیے)

### 2.4 CORS Settings Update کریں

Backend کی deployment کے بعد، Railway آپ کو ایک URL دے گا (مثال: `https://your-app.railway.app`)

اب `backend/server.js` میں CORS settings update کریں:

```javascript
// Line 14 اور 43 میں یہ تبدیلی کریں:
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174', 
    'http://localhost:5175',
    'https://your-vercel-app.vercel.app'  // یہاں اپنا Vercel URL add کریں
];

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

// Socket.io میں بھی:
const io = socketIo(server, {
    cors: {
        origin: allowedOrigins,
        credentials: true
    }
});
```

### 2.5 Deployment Verify کریں

1. Railway dashboard میں **"Deployments"** tab check کریں
2. Build logs میں errors check کریں
3. آپ کے Railway URL پر جائیں - آپ کو "Home Ziaka Backend Running" نظر آنا چاہیے

---

## ⚡ Step 3: Frontend Deployment on Vercel

### 3.1 Frontend Code Update کریں

پہلے frontend کو production کے لیے تیار کریں:

#### 3.1.1 `frontend/src/utils/axios.js` Update کریں

```javascript
import axios from 'axios';

// Production میں Railway URL استعمال کریں
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5020';

axios.defaults.baseURL = API_URL;
axios.defaults.withCredentials = true;

export default axios;
```

#### 3.1.2 `frontend/src/utils/socket.js` Update کریں

```javascript
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5020';

const socket = io(SOCKET_URL, {
    withCredentials: true,
    transports: ['websocket', 'polling']
});

export default socket;
```

#### 3.1.3 `frontend/src/components/Chat.jsx` Update کریں

```javascript
// Line 7 کے قریب:
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5020';
const socket = io(SOCKET_URL, {
    withCredentials: true,
    transports: ['websocket', 'polling']
});
```

### 3.2 Changes کو GitHub پر Push کریں

```bash
git add .
git commit -m "Update API URLs for production"
git push
```

### 3.3 Vercel پر Deploy کریں

1. [Vercel.com](https://vercel.com) پر جائیں اور **GitHub سے login** کریں
2. **"Add New Project"** پر کلک کریں
3. اپنی **HomeZaika repository** import کریں
4. **Framework Preset**: Vite select کریں
5. **Root Directory**: `frontend` select کریں
6. **Build Settings** (auto-detect ہو جائیں گے):
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### 3.4 Environment Variables Set کریں

Vercel project settings میں:

1. **"Settings"** → **"Environment Variables"** پر جائیں
2. یہ variables add کریں:

```env
VITE_API_URL=https://your-backend.railway.app
VITE_SOCKET_URL=https://your-backend.railway.app
```

**Important:** `your-backend.railway.app` کو اپنے actual Railway URL سے replace کریں!

### 3.5 Deploy کریں

1. **"Deploy"** بٹن پر کلک کریں
2. Deployment مکمل ہونے کا انتظار کریں
3. آپ کو ایک live URL ملے گا (مثال: `https://home-zaika.vercel.app`)

---

## 🔄 Step 4: Final Configuration

### 4.1 Backend میں Frontend URL Add کریں

اب جب آپ کے پاس Vercel URL ہے:

1. `backend/server.js` میں CORS origins update کریں (اگر پہلے نہیں کیا):

```javascript
const allowedOrigins = [
    'http://localhost:5173',
    'https://your-app.vercel.app'  // اپنا actual Vercel URL
];
```

2. Changes کو commit اور push کریں:
```bash
git add backend/server.js
git commit -m "Add Vercel URL to CORS"
git push
```

3. Railway automatically redeploy کر دے گا

### 4.2 Testing

1. اپنے Vercel URL پر جائیں
2. Sign up کریں اور test order create کریں
3. Check کریں کہ:
   - ✅ User registration کام کر رہا ہے
   - ✅ Login/Logout کام کر رہا ہے
   - ✅ Food items display ہو رہی ہیں
   - ✅ Cart functionality کام کر رہی ہے
   - ✅ Orders place ہو رہے ہیں
   - ✅ Chat feature کام کر رہا ہے

---

## 🐛 Troubleshooting / مسائل کا حل

### Issue 1: "Network Error" یا API calls fail ہو رہی ہیں

**حل:**
- Vercel environment variables check کریں (`VITE_API_URL` صحیح ہے؟)
- Railway backend running ہے؟ Logs check کریں
- Browser console میں CORS errors check کریں
- Backend میں Vercel URL CORS origins میں add ہے؟

### Issue 2: Database connection fail

**حل:**
- MongoDB Atlas میں Network Access check کریں (`0.0.0.0/0` allowed ہے؟)
- `MONGO_URI` environment variable صحیح ہے؟
- Password میں special characters ہیں تو URL encode کریں

### Issue 3: Session/Authentication کام نہیں کر رہا

**حل:**
- `SESSION_SECRET` environment variable set ہے؟
- `withCredentials: true` axios اور socket میں set ہے؟
- CORS credentials allowed ہیں؟

### Issue 4: Images upload نہیں ہو رہیں

**حل:**
- Cloudinary environment variables check کریں
- Cloudinary account active ہے؟

### Issue 5: Socket.io/Chat کام نہیں کر رہا

**حل:**
- Railway میں WebSocket support enabled ہے (default enabled ہوتا ہے)
- Socket URL صحیح ہے؟
- Browser console میں socket connection errors check کریں

---

## 📝 Environment Variables Summary

### Backend (Railway)
```env
PORT=5020
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/homeziaka
SESSION_SECRET=strong_random_secret_minimum_32_characters
NODE_ENV=production
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (Vercel)
```env
VITE_API_URL=https://your-backend.railway.app
VITE_SOCKET_URL=https://your-backend.railway.app
```

---

## 🎉 Deployment Complete!

آپ کا HomeZaika app اب live ہے! 🚀

- **Frontend URL**: `https://your-app.vercel.app`
- **Backend URL**: `https://your-backend.railway.app`

### اگلے قدم:

1. ✅ Custom domain add کریں (Vercel اور Railway دونوں میں)
2. ✅ SSL certificates automatic ہیں (Vercel اور Railway دونوں میں)
3. ✅ Production میں testing کریں
4. ✅ Analytics add کریں (optional)
5. ✅ Monitoring setup کریں (Railway اور Vercel built-in analytics دیتے ہیں)

---

## 🆘 مزید مدد

اگر کوئی مسئلہ ہو تو:

1. **Railway Logs**: Railway dashboard → Your Service → Deployments → View Logs
2. **Vercel Logs**: Vercel dashboard → Your Project → Deployments → Function Logs
3. **Browser Console**: F12 دبائیں اور Console tab check کریں

---

**Good Luck! 🎊**

اگر کوئی سوال ہو تو پوچھیں!
