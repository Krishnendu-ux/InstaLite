/**
 * API Service File
 * This file contains all API calls and fake data
 * You can replace these with real API calls later
 */

// Fake User Data
const FAKE_USERS = [
  {
    id: '1',
    username: 'brandshapper',
    profileImage: require('../assets/p1.jpg'),
    bio: 'Marketing Specialist',
    followers: 1520,
    following: 420,
  },
  {
    id: '2',
    username: 'meow.fia',
    profileImage: require('../assets/meow.jpg'),
    bio: 'Cat Lover 🐱',
    followers: 890,
    following: 310,
  },
  {
    id: '3',
    username: 'aman._.verma',
    profileImage: require('../assets/aman.jpg'),
    bio: 'Photography | Travel',
    followers: 2100,
    following: 550,
  },
  {
    id: '4',
    username: 'aadxarsh_',
    profileImage: require('../assets/aada.jpg'),
    bio: 'Fitness Enthusiast 💪',
    followers: 1350,
    following: 480,
  },
  {
    id: '5',
    username: 'aryaman_kanoi',
    profileImage: require('../assets/arya.jpg'),
    bio: 'Tech & Art Lover',
    followers: 765,
    following: 290,
  },
];

// Fake Posts Data
const FAKE_POSTS = [
  {
    id: '1',
    userId: '1',
    user: 'brandshapper',
    caption: ' Marketing nahi toh business ka future hi blur ho jata hai 📉 #Marketing #Business',
    profile: require('../assets/p1.jpg'),
    postImage: require('../assets/post1.jpg'),
    likes: 234,
    comments: 45,
    timestamp: new Date(2024, 0, 15),
  },
  {
    id: '2',
    userId: '2',
    user: 'meow.fia',
    caption: ' Wanna fight? 🥊 My kitten is the toughest! #CatLife #Adorable',
    profile: require('../assets/meow.jpg'),
    postImage: require('../assets/post.jpg'),
    likes: 567,
    comments: 89,
    timestamp: new Date(2024, 0, 14),
  },
  {
    id: '3',
    userId: '3',
    user: 'aman._.verma',
    caption: ' Sunrise at the mountains 🌅 Nothing beats nature photography #TravelDiaries #Photography',
    profile: require('../assets/aman.jpg'),
    postImage: require('../assets/post2.jpg'),
    likes: 892,
    comments: 156,
    timestamp: new Date(2024, 0, 13),
  },
  {
    id: '4',
    userId: '4',
    user: 'aadxarsh_',
    caption: ' 100 Push-ups completed! 💪 Fitness journey continues #GymLife #FitnessGoals',
    profile: require('../assets/aada.jpg'),
    postImage: require('../assets/post3.jpeg'),
    likes: 445,
    comments: 78,
    timestamp: new Date(2024, 0, 12),
  },
  {
    id: '5',
    userId: '5',
    user: 'aryaman_kanoi',
    caption: ' Digital Art & Code 🎨💻 Creating beautiful things with technology #Art #Code #Design',
    profile: require('../assets/arya.jpg'),
    postImage: require('../assets/profile.jpeg'),
    likes: 623,
    comments: 112,
    timestamp: new Date(2024, 0, 11),
  },
];

// Fake Stories Data
const FAKE_STORIES = [
  { id: '1', name: 'Your story', img: require('../assets/me.jpg') },
  { id: '2', name: 'aman._.verma', img: require('../assets/aman.jpg') },
  { id: '3', name: 'aadxarsh_', img: require('../assets/aada.jpg') },
  { id: '4', name: 'abneeth_', img: require('../assets/abn.jpg') },
  { id: '5', name: 'aryaman_kanoi', img: require('../assets/arya.jpg') },
];

/**
 * API Service Functions
 * These simulate API calls using fake data
 * Replace setTimeout with actual axios/fetch calls
 */

// Get all posts with networking simulation
export const fetchPosts = async () => {
  return new Promise((resolve, reject) => {
    // Simulate network delay (200-500ms)
    setTimeout(() => {
      try {
        // Here you would normally call: 
        // const response = await axios.get('https://your-api.com/posts');
        // return response.data;
        
        resolve(FAKE_POSTS);
      } catch (error) {
        reject(new Error('Failed to fetch posts: ' + error.message));
      }
    }, 300);
  });
};

// Get specific user data
export const fetchUser = async (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const user = FAKE_USERS.find(u => u.id === userId);
        if (!user) {
          reject(new Error('User not found'));
        }
        resolve(user);
      } catch (error) {
        reject(new Error('Failed to fetch user: ' + error.message));
      }
    }, 200);
  });
};

// Get all users
export const fetchAllUsers = async () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(FAKE_USERS);
      } catch (error) {
        reject(new Error('Failed to fetch users: ' + error.message));
      }
    }, 250);
  });
};

// Get stories
export const fetchStories = async () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(FAKE_STORIES);
      } catch (error) {
        reject(new Error('Failed to fetch stories: ' + error.message));
      }
    }, 200);
  });
};

// Like a post (POST request simulation)
export const likePost = async (postId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // Here you would call: 
        // const response = await axios.post('https://your-api.com/posts/like', {postId});
        
        resolve({ success: true, message: 'Post liked successfully' });
      } catch (error) {
        reject(new Error('Failed to like post: ' + error.message));
      }
    }, 300);
  });
};

// Comment on a post (POST request simulation)
export const commentOnPost = async (postId, comment) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // Here you would call:
        // const response = await axios.post('https://your-api.com/posts/comment', {postId, text: comment});
        
        resolve({ 
          success: true, 
          comment: {
            id: Math.random().toString(),
            text: comment,
            timestamp: new Date(),
          }
        });
      } catch (error) {
        reject(new Error('Failed to comment: ' + error.message));
      }
    }, 300);
  });
};

// Upload a new post (multipart form data)
export const uploadPost = async (image, caption) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // Here you would normally use FormData and axios:
        // const formData = new FormData();
        // formData.append('image', image);
        // formData.append('caption', caption);
        // const response = await axios.post('https://your-api.com/posts/upload', formData);
        
        resolve({
          success: true,
          post: {
            id: Math.random().toString(),
            caption,
            image,
            timestamp: new Date(),
          }
        });
      } catch (error) {
        reject(new Error('Failed to upload post: ' + error.message));
      }
    }, 500);
  });
};

export default {
  fetchPosts,
  fetchUser,
  fetchAllUsers,
  fetchStories,
  likePost,
  commentOnPost,
  uploadPost,
};
