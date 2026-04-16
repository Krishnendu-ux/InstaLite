/**
 * Network Configuration & Utilities
 * Handles all networking-related setup and axios configuration
 * Use this for connecting to real APIs
 */

/**
 * AXIOS SETUP (Recommended for API calls)
 * 
 * To use axios, first install it:
 * npm install axios
 * 
 * Then import and use it like this:
 */

/*
import axios from 'axios';

// Create Axios Instance with base configuration
const axiosInstance = axios.create({
  baseURL: 'https://your-api.com/api/v1',  // Replace with your API URL
  timeout: 10000,  // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
    // Add auth token here later:
    // 'Authorization': `Bearer ${authToken}`
  },
});

// Add request interceptor for logging
axiosInstance.interceptors.request.use(
  config => {
    console.log('API Request:', config.url);
    return config;
  },
  error => Promise.reject(error)
);

// Add response interceptor for error handling
axiosInstance.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default axiosInstance;
*/

/**
 * NATIVE FETCH API (Built-in, no installation needed)
 * 
 * Example API calls using fetch:
 */

// API Configuration
export const API_BASE_URL = 'https://your-api-domain.com/api';

/**
 * GET Request - Fetch posts from API
 * Replace 'your-api-domain.com' with your actual API
 * 
 * Example:
 * fetchPostsFromAPI()
 *   .then(posts => console.log(posts))
 *   .catch(error => console.error('Error:', error))
 */
export const fetchPostsFromRealAPI = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Add Authorization header if API requires auth:
        // 'Authorization': `Bearer ${your_auth_token}`
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch posts from API:', error);
    throw error;
  }
};

/**
 * POST Request - Like a post
 * 
 * Example:
 * likePostAPI('post-id-123')
 *   .then(result => console.log('Liked!'))
 *   .catch(error => console.error('Error:', error))
 */
export const likePostAPI = async (postId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}/like`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${your_auth_token}`
      },
      body: JSON.stringify({
        // Any data you need to send
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to like post:', error);
    throw error;
  }
};

/**
 * POST Request with FormData - Upload a post with image
 * 
 * Example:
 * uploadPostAPI(imageUri, 'Amazing post! 🎉')
 *   .then(result => console.log('Posted!'))
 *   .catch(error => console.error('Error:', error))
 */
export const uploadPostAPI = async (imageUri, caption) => {
  try {
    // Create FormData object for multipart/form-data
    const formData = new FormData();
    
    // Add image file
    formData.append('image', {
      uri: imageUri,
      type: 'image/jpeg', // Change based on actual file type
      name: 'photo.jpg',
    });

    // Add caption text
    formData.append('caption', caption);
    formData.append('timestamp', new Date().toISOString());

    const response = await fetch(`${API_BASE_URL}/posts/upload`, {
      method: 'POST',
      headers: {
        // DO NOT set Content-Type for FormData
        // React Native will set it automatically
        // 'Authorization': `Bearer ${your_auth_token}`
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to upload post:', error);
    throw error;
  }
};

/**
 * POST Request - Comment on a post
 * 
 * Example:
 * commentAPI('post-id-123', 'Great photo!')
 *   .then(result => console.log('Commented!'))
 *   .catch(error => console.error('Error:', error))
 */
export const commentAPI = async (postId, commentText) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}/comment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${your_auth_token}`
      },
      body: JSON.stringify({
        text: commentText,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to comment:', error);
    throw error;
  }
};

/**
 * GET Request with Query Parameters
 * 
 * Example:
 * searchAPI('flutter')
 *   .then(results => console.log(results))
 *   .catch(error => console.error('Error:', error))
 */
export const searchAPI = async (query) => {
  try {
    // URL encoding
    const encodedQuery = encodeURIComponent(query);
    const response = await fetch(
      `${API_BASE_URL}/search?q=${encodedQuery}&limit=20`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // 'Authorization': `Bearer ${your_auth_token}`
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to search:', error);
    throw error;
  }
};

/**
 * DELETE Request - Delete a post
 * 
 * Example:
 * deletePostAPI('post-id-123')
 *   .then(result => console.log('Deleted!'))
 *   .catch(error => console.error('Error:', error))
 */
export const deletePostAPI = async (postId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${your_auth_token}`
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to delete post:', error);
    throw error;
  }
};

/**
 * Error Handler Utility
 * Use this to handle API errors consistently
 */
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    console.error('API Error Status:', error.response.status);
    console.error('API Error Data:', error.response.data);
    return error.response.data.message || 'Server error occurred';
  } else if (error.request) {
    // Request made but no response
    console.error('Network Error:', error.request);
    return 'Network connection failed';
  } else {
    // Error in request setup
    console.error('Error:', error.message);
    return error.message;
  }
};

export default {
  fetchPostsFromRealAPI,
  likePostAPI,
  uploadPostAPI,
  commentAPI,
  searchAPI,
  deletePostAPI,
  handleAPIError,
};
