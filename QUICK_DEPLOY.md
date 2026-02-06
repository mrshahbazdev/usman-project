# Quick Deployment Reference / فوری ڈیپلائمنٹ ریفرنس

## 🚀 Quick Steps / فوری قدم

### 1️⃣ MongoDB Atlas (Database)
```
1. mongodb.com/cloud/atlas پر جائیں
2. Free cluster بنائیں
3. Database user بنائیں (username + password save کریں)
4. Network Access میں 0.0.0.0/0 add کریں
5. Connection string copy کریں
```

### 2️⃣ Railway (Backend)
```
1. railway.app پر GitHub سے login کریں
2. New Project → Deploy from GitHub repo
3. HomeZaika repository select کریں
4. Root Directory: backend
5. Environment Variables add کریں:
   - MONGO_URI=your_mongodb_connection_string
   - SESSION_SECRET=random_32_character_string
   - PORT=5020
   - NODE_ENV=production
   - FRONTEND_URL=https://your-app.vercel.app (بعد میں add کریں)
6. Deploy کریں
7. Railway URL copy کریں (مثال: https://your-app.railway.app)
```

### 3️⃣ Vercel (Frontend)
```
1. vercel.com پر GitHub سے login کریں
2. New Project → Import HomeZaika repository
3. Root Directory: frontend
4. Framework: Vite
5. Environment Variables add کریں:
   - VITE_API_URL=https://your-backend.railway.app
   - VITE_SOCKET_URL=https://your-backend.railway.app
6. Deploy کریں
7. Vercel URL copy کریں
```

### 4️⃣ Final Step
```
Railway میں واپس جائیں اور یہ environment variable add کریں:
FRONTEND_URL=https://your-app.vercel.app

Railway automatically redeploy کر دے گا
```

---

## 📝 Environment Variables Checklist

### Backend (Railway) ✅
- [ ] `MONGO_URI` - MongoDB Atlas connection string
- [ ] `SESSION_SECRET` - Random 32+ character string
- [ ] `PORT` - 5020
- [ ] `NODE_ENV` - production
- [ ] `FRONTEND_URL` - Your Vercel URL
- [ ] `CLOUDINARY_CLOUD_NAME` - (Optional)
- [ ] `CLOUDINARY_API_KEY` - (Optional)
- [ ] `CLOUDINARY_API_SECRET` - (Optional)

### Frontend (Vercel) ✅
- [ ] `VITE_API_URL` - Your Railway backend URL
- [ ] `VITE_SOCKET_URL` - Your Railway backend URL

---

## 🔗 Important URLs

### Development
- Frontend: http://localhost:5173
- Backend: http://localhost:5020

### Production (بعد میں fill کریں)
- Frontend: https://_________________.vercel.app
- Backend: https://_________________.railway.app
- Database: MongoDB Atlas Cluster

---

## ✅ Testing Checklist

بعد از ڈیپلائمنٹ یہ test کریں:

- [ ] Website کھل رہی ہے
- [ ] Sign up کام کر رہا ہے
- [ ] Login کام کر رہا ہے
- [ ] Food items دکھ رہی ہیں
- [ ] Cart میں items add ہو رہے ہیں
- [ ] Order place ہو رہا ہے
- [ ] Chat feature کام کر رہا ہے
- [ ] Image uploads کام کر رہے ہیں (اگر Cloudinary setup ہے)

---

## 🐛 Common Issues / عام مسائل

### Issue: API calls fail
**Fix:** Vercel environment variables check کریں

### Issue: CORS error
**Fix:** Railway میں FRONTEND_URL add کریں

### Issue: Database connection failed
**Fix:** MongoDB Atlas Network Access میں 0.0.0.0/0 allowed ہے؟

### Issue: Chat not working
**Fix:** VITE_SOCKET_URL صحیح ہے؟

---

## 📚 Full Guide

مکمل تفصیلی گائیڈ کے لیے `DEPLOYMENT_GUIDE.md` دیکھیں

---

**Good Luck! 🎉**
