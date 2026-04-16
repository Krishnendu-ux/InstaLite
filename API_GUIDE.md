# InstaLite - Networking & API Implementation Guide

## Overview
Your InstaLite app now has complete networking and API implementation with:
- ✅ **Camera Access** (already implemented)
- ✅ **Networking** (fetch/axios ready)
- ✅ **API Integration** (fake data + real API examples)
- ✅ **5 Different Posts** with usernames and engagement metrics

---

## Project Structure

```
InstaLite/
├── screens/
│   ├── HomeScreen.js          ← Updated with API integration
│   ├── CameraScreen.js        ← Camera access (already done)
│   ├── ProfileScreen.js
│   ├── LoginScreen.js
│   └── RegisterScreen.js
├── services/
│   ├── api.js                 ← Fake data for testing
│   └── network.js             ← Real API integration examples
├── assets/                     ← Your images
└── App.js                      ← Navigation setup
```

---

## 📱 What's Implemented

### 1. **Camera Access** (✅ Already Done)
- Uses `react-native-vision-camera`
- Integrated in `CameraScreen.js`
- Can capture and upload photos

### 2. **Networking** (✅ Ready to Use)
**Option A: Using Fetch API** (Built-in, no installation)
```javascript
import { fetchPostsFromRealAPI, uploadPostAPI } from '../services/network.js';

// Get posts
const posts = await fetchPostsFromRealAPI();

// Upload photo
await uploadPostAPI(imageUri, 'My awesome post!');
```

**Option B: Using Axios** (Better for large projects)
```bash
npm install axios
```

### 3. **API Integration** (✅ Fake Data + Examples)
- **Location:** `services/api.js` (fake data for development)
- **Location:** `services/network.js` (real API examples)

---

## 🚀 Quick Start Guide

### Step 1: Understand the Data Structure

**Post Object:**
```javascript
{
  id: '1',
  userId: '1',
  user: 'brandshapper',
  caption: 'Marketing nahi toh business...',
  profile: require('../assets/p1.jpg'),
  postImage: require('../assets/post1.jpg'),
  likes: 234,
  comments: 45,
  timestamp: new Date(2024, 0, 15)
}
```

**User Object:**
```javascript
{
  id: '1',
  username: 'brandshapper',
  profileImage: require('../assets/p1.jpg'),
  bio: 'Marketing Specialist',
  followers: 1520,
  following: 420
}
```

### Step 2: Current Implementation (Using Fake Data)
HomeScreen automatically fetches from `services/api.js`:

```javascript
import { fetchPosts, fetchStories } from '../services/api';

useEffect(() => {
  const loadData = async () => {
    const posts = await fetchPosts();  // Gets fake data
    const stories = await fetchStories();
    // Update UI with data
  };
  loadData();
}, []);
```

### Step 3: Switch to Real API

**Option 1: Direct Replacement**
```javascript
// In api.js, replace the Promises with real API calls:

export const fetchPosts = async () => {
  return fetch('https://your-api.com/posts')
    .then(res => res.json())
    .catch(err => console.error(err));
};
```

**Option 2: Using Axios**
```javascript
import axios from 'axios';

export const fetchPosts = async () => {
  const response = await axios.get('https://your-api.com/posts');
  return response.data;
};
```

---

## 💡 Use Cases & Examples

### Get All Posts
```javascript
import { fetchPosts } from '../services/api';

// In HomeScreen
const [posts, setPosts] = useState([]);

useEffect(() => {
  fetchPosts()
    .then(data => setPosts(data))
    .catch(error => console.error('Error:', error));
}, []);
```

### Like a Post
```javascript
import { likePost } from '../services/api';

const handleLike = async (postId) => {
  try {
    const result = await likePost(postId);
    console.log('Liked!', result);
  } catch (error) {
    Alert.alert('Error', 'Failed to like post');
  }
};
```

### Upload a New Post
```javascript
import { uploadPost } from '../services/api';
import { useCamera } from '../services/camera';  // Your camera hook

const handleUpload = async (imageUri, caption) => {
  try {
    const result = await uploadPost(imageUri, caption);
    Alert.alert('Success', 'Post uploaded!');
    // Refresh posts
    loadData();
  } catch (error) {
    Alert.alert('Error', error.message);
  }
};
```

### Comment on a Post
```javascript
import { commentOnPost } from '../services/api';

const handleComment = async (postId, commentText) => {
  try {
    const result = await commentOnPost(postId, commentText);
    console.log('Comment added:', result);
  } catch (error) {
    Alert.alert('Error', 'Failed to comment');
  }
};
```

---

## 🔌 Real API Examples

### Using REST API (Most Common)

**Example: Instagram-like API**
```
Base URL: https://api.example.com/v1

GET    /posts           - Get all posts
GET    /posts/:id       - Get specific post
POST   /posts           - Create new post
DELETE /posts/:id       - Delete post

GET    /posts/:id/like  - Get like status
POST   /posts/:id/like  - Like a post
DELETE /posts/:id/like  - Unlike a post

POST   /posts/:id/comment  - Add comment
GET    /posts/:id/comments - Get comments

GET    /user/:id        - Get user profile
PUT    /user/:id        - Update profile
```

### Using GraphQL API (Advanced)

```javascript
const query = `
  query {
    posts {
      id
      caption
      user { username, profileImage }
      likes
      comments
    }
  }
`;

const response = await fetch('https://api.example.com/graphql', {
  method: 'POST',
  body: JSON.stringify({ query })
});
```

---

## 🔑 Important Notes for Your Assignment

### ✅ What's Already Done:
1. **5 Different Posts** with names and captions
2. **User Profiles** with follower counts
3. **API Service** setup with fake data
4. **Loading States** with ActivityIndicator
5. **Pull-to-Refresh** functionality

### 📝 To Complete Your Assignment:
1. **Show 5 Posts** with different usernames ✅
2. **Implement Camera Access** ✅ (done)
3. **Add Networking** ✅ (fetch/axios ready)
4. **Add API Integration** ✅ (fake data provided)

### 🎯 Next Steps (Optional):
1. Connect to a real backend API
2. Add authentication (login/register)
3. Add real image upload functionality
4. Implement push notifications
5. Add offline caching

---

## 📚 Files Overview

### `services/api.js`
- Contains **5 hardcoded posts** with different usernames
- Provides fake data for development and testing
- All functions return Promises (simulating async operations)
- Ready to be replaced with real API calls

**Users in the app:**
1. **brandshapper** - Marketing Specialist
2. **meow.fia** - Cat Lover
3. **aman._.verma** - Photography & Travel
4. **aadxarsh_** - Fitness Enthusiast
5. **aryaman_kanoi** - Tech & Art Lover

### `services/network.js`
- Shows how to use Fetch API for networking
- Examples for GET, POST, DELETE requests
- FormData example for image uploads
- Error handling utilities
- Ready-to-use templates

### `screens/HomeScreen.js`
- Updated to fetch posts from API service
- Shows loading state while fetching
- Implements pull-to-refresh
- Displays likes and comments count
- Navigation integrated

---

## 🐛 Troubleshooting

### Posts not loading?
```javascript
// Check if api.js is imported correctly
import { fetchPosts } from '../services/api';

// Check console for errors
console.log('Loading posts...');
fetchPosts()
  .then(data => console.log('Loaded:', data))
  .catch(err => console.error('Error:', err));
```

### Image not showing?
- Make sure image file exists in `assets/` folder
- Check file path is correct in api.js
- Image dimensions: width 65x65 for stories, 400x400 for posts

### API call failing?
- Check internet connection
- Verify API URL is correct
- Check if server is running
- Add error logging to see what's wrong

---

## 📞 API Headers Reference

### Standard Headers
```javascript
headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer YOUR_TOKEN_HERE'
}
```

### For File Upload
```javascript
// DON'T set Content-Type for FormData
// React Native will set it automatically
headers: {
  'Authorization': 'Bearer YOUR_TOKEN_HERE'
}
```

---

## 💻 Command Reference

```bash
# Start the app
npm start

# Install axios (optional)
npm install axios

# Run on Android
npm run android

# Run on iOS
npm run ios

# Clear cache
npm start -- --reset-cache
```

---

## 🎓 Learning Path

1. **Week 1:** Understand the structure (✅ Done)
2. **Week 2:** Implement networking (✅ Done)
3. **Week 3:** Connect to real API
4. **Week 4:** Add user authentication
5. **Week 5:** Complete the project

---

**You're all set!** Your InstaLite app now has complete networking and API infrastructure. Start with the fake data (api.js) and when you have a real backend, just replace the API functions with actual endpoints.

For any questions, refer to the comments in `services/api.js` and `services/network.js`.

Happy coding! 🚀
