# 🚀 InstaLite - Quick Start Guide

## How to Run Your Project

### Step 1: Install Dependencies
```bash
cd c:\React_Native\InstaLite
npm install
```

### Step 2: Start the Development Server
```bash
npm start
```

### Step 3: Run on Your Device

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

---

## 📱 What You'll See

When you run the app:

1. **Loading Screen** - Briefly shows "Loading posts..." with spinner
2. **HomeScreen** - Displays:
   - Instagram header with camera button (+)
   - Stories carousel with 5 stories
   - **5 different posts** from 5 different users:
     - brandshapper
     - meow.fia
     - aman._.verma
     - aadxarsh_
     - aryaman_kanoi
   - Each post shows:
     - User profile picture & name
     - Post image
     - Like button (heart icon)
     - Comment button
     - Share button
     - Likes count and comments count
     - Caption text
   - Bottom navigation with 5 icons

3. **Interactive Features:**
   - Tap camera (+) button → Opens CameraScreen
   - Swipe down → Pull-to-refresh (reloads posts)
   - Tap profile icon → Opens ProfileScreen

---

## 🎨 The 5 Posts Shown

### Post 1
- **User:** brandshapper
- **Caption:** Marketing nahi toh business ka future hi blur ho jata hai 📉
- **Likes:** 234
- **Comments:** 45

### Post 2
- **User:** meow.fia
- **Caption:** Wanna fight? 🥊 My kitten is the toughest!
- **Likes:** 567
- **Comments:** 89

### Post 3
- **User:** aman._.verma
- **Caption:** Sunrise at the mountains 🌅 Nothing beats nature photography
- **Likes:** 892
- **Comments:** 156

### Post 4
- **User:** aadxarsh_
- **Caption:** 100 Push-ups completed! 💪 Fitness journey continues
- **Likes:** 445
- **Comments:** 78

### Post 5
- **User:** aryaman_kanoi
- **Caption:** Digital Art & Code 🎨💻 Creating beautiful things with technology
- **Likes:** 623
- **Comments:** 112

---

## 🔧 Project Structure

```
InstaLite/
├── 📄 App.js                    ← Main navigation
├── 📄 package.json              ← Dependencies
├── 📁 screens/
│   ├── HomeScreen.js            ← Feed with 5 posts (✅ UPDATED)
│   ├── CameraScreen.js          ← Camera access (✅ Done)
│   ├── ProfileScreen.js         ← User profile
│   ├── LoginScreen.js           ← Login page
│   └── RegisterScreen.js        ← Registration
├── 📁 services/
│   ├── api.js                   ← Fake data & API functions (✅ NEW)
│   └── network.js               ← Real API examples (✅ NEW)
├── 📁 assets/                   ← Images
│   ├── p1.jpg, meow.jpg, aman.jpg
│   ├── aada.jpg, arya.jpg
│   ├── post1.jpg, post2.jpg, post3.jpeg
│   └── ... more images
├── 📄 API_GUIDE.md              ← Complete guide (✅ NEW)
├── 📄 INTERACTIVE_EXAMPLE.js    ← Like/comment example (✅ NEW)
└── 📄 ASSIGNMENT_CHECKLIST.md   ← Checklist (✅ NEW)
```

---

## ✅ Assignment Requirements - CHECK!

| Requirement | Status | Location |
|-------------|--------|----------|
| 5 different posts | ✅ | `services/api.js` (lines 43-100) |
| Different usernames | ✅ | `services/api.js` (5 unique users) |
| Camera access | ✅ | `screens/CameraScreen.js` |
| Networking setup | ✅ | `services/network.js` |
| API integration | ✅ | `services/api.js` + `services/network.js` |
| Fake data | ✅ | `services/api.js` (test without real backend) |
| HomeScreen updated | ✅ | `screens/HomeScreen.js` (uses API service) |

---

## 🎯 Testing Checklist

- [ ] App starts without errors
- [ ] HomeScreen shows loading spinner briefly
- [ ] 5 posts appear with different users
- [ ] All images load correctly
- [ ] Bottom navigation works
- [ ] Pull-to-refresh works (swipe down)
- [ ] Camera button opens CameraScreen
- [ ] Profile button works
- [ ] Posts show like and comment counts

---

## 🐛 If Something Goes Wrong

### App won't start?
```bash
# Clear cache and restart
npm start -- --reset-cache
npm start
```

### Module not found error?
```bash
# Reinstall all dependencies
rm -r node_modules
npm install
npm start
```

### Images not showing?
- Check `assets/` folder has all images
- Check file names match in `api.js`
- Make sure assets folder is in project root

### Posts not loading?
- Check browser console for errors
- Check that `services/api.js` exists
- Check HomeScreen imports from api correctly

---

## 📝 Files You Need to Know About

### 1. **services/api.js** ← MAIN FILE FOR FAKE DATA
Contains:
- 5 users with profiles
- 5 posts with captions
- Stories array
- API functions (fetchPosts, fetchStories, likePost, etc.)

**To see the fake data:**
```javascript
import { FAKE_POSTS, FAKE_USERS } from '../services/api';
console.log(FAKE_POSTS); // See all 5 posts
```

### 2. **services/network.js** ← FOR REAL API LATER
Contains templates for:
- Fetch API examples
- Axios setup (optional)
- Real API call patterns

**To use real API later:**
```javascript
import { fetchPostsFromRealAPI } from '../services/network';
const posts = await fetchPostsFromRealAPI();
```

### 3. **screens/HomeScreen.js** ← USES API SERVICE
Already integrated with:
- `fetchPosts()` to load data
- `fetchStories()` for stories
- useEffect hook for auto-loading
- Pull-to-refresh
- Loading states

---

## 🔌 Networking Implementation

### How It Works Right Now ✅

```
1. App Starts
   ↓
2. HomeScreen mounts
   ↓
3. useEffect runs → fetchPosts()
   ↓
4. Fake API returns 5 posts (300ms delay)
   ↓
5. UI updates with 5 posts
   ↓
6. User sees: brandshapper, meow.fia, aman._.verma, aadxarsh_, aryaman_kanoi
```

### How to Add Real API ⏭️

Just update the functions in `services/api.js`:

```javascript
export const fetchPosts = async () => {
  // Replace with real API call
  return fetch('https://your-api.com/posts')
    .then(res => res.json());
};
```

**That's it!** The rest of the code stays the same.

---

## 💡 Pro Tips

1. **Start with fake data** - Test your UI first
2. **Use console.log** - Add logs to see data flowing
3. **Check DevTools** - React DevTools helps debug state
4. **Test on device** - Emulator vs real device can behave differently
5. **Keep API functions separate** - Easy to swap to real API later

---

## 🎓 What You Learned

- ✅ How to fetch data in React Native
- ✅ How to use useState and useEffect hooks
- ✅ How to create a service layer for API calls
- ✅ How to show loading states
- ✅ How to implement pull-to-refresh
- ✅ How to handle errors
- ✅ How to structure fake data for testing

---

## 🚀 Next Steps

1. **Run the app** - See your 5 posts!
2. **Modify fake data** - Change post captions, add more posts
3. **Test networking** - See how fetch works
4. **Add real API** - When you have a backend
5. **Add authentication** - Store user tokens
6. **Deploy** - Put on Google Play Store or App Store

---

## 📞 Need Help?

1. Check **API_GUIDE.md** - Full documentation
2. Look at **services/api.js** - Comments explain each function
3. See **INTERACTIVE_EXAMPLE.js** - Advanced features like/comment
4. Read **ASSIGNMENT_CHECKLIST.md** - Verify everything is done

---

**Everything is ready!** Your InstaLite app has:
- ✅ 5 different posts
- ✅ 5 different usernames
- ✅ Camera access
- ✅ Networking infrastructure
- ✅ API service layer

**Just run `npm start` and see it work!** 🎉

---

**Happy coding!** 💻✨
