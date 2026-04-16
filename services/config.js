/**
 * Configuration File for InstaLite
 * 
 * Instructions:
 * 1. Save this file as "config.js" in the "services" folder
 * 2. Update API_BASE_URL with your actual API endpoint
 * 3. Import this in your api.js and network.js files
 * 4. Use CONFIG.API_BASE_URL in your fetch/axios calls
 */

// Environment Detection
const ENV = {
  DEV: 'development',
  PROD: 'production',
};

const current_env = ENV.DEV; // Change to ENV.PROD for production

// API Configuration
const CONFIG = {
  // ============================================
  // DEVELOPMENT (Using Fake Data)
  // ============================================
  development: {
    // API Endpoints (not used with fake data)
    API_BASE_URL: 'http://localhost:3000/api',
    
    // Fake data delay (in milliseconds)
    FAKE_API_DELAY: 300,
    
    // Enable debugging
    DEBUG_MODE: true,
    
    // Feature flags
    USE_FAKE_DATA: true,
  },

  // ============================================
  // PRODUCTION (Using Real API)
  // ============================================
  production: {
    // Your actual API endpoint (CHANGE THIS!)
    API_BASE_URL: 'https://api.example.com/v1',
    
    // Real API doesn't need delay
    FAKE_API_DELAY: 0,
    
    // Disable debugging in production
    DEBUG_MODE: false,
    
    // Use real API
    USE_FAKE_DATA: false,
  },
};

// Select current configuration
const CURRENT_CONFIG = CONFIG[current_env];

export default {
  ...CURRENT_CONFIG,
  ENV: current_env,
};

// ============================================
// HOW TO USE IN YOUR FILES
// ============================================

/**
 * In services/api.js:
 * 
 * import CONFIG from './config';
 * 
 * export const fetchPosts = async () => {
 *   if (CONFIG.USE_FAKE_DATA) {
 *     // Simulate delay
 *     await new Promise(resolve => 
 *       setTimeout(resolve, CONFIG.FAKE_API_DELAY)
 *     );
 *     return FAKE_POSTS;
 *   } else {
 *     // Use real API
 *     return fetch(`${CONFIG.API_BASE_URL}/posts`)
 *       .then(res => res.json());
 *   }
 * };
 */

/**
 * In services/network.js:
 * 
 * import CONFIG from './config';
 * 
 * export const fetchPostsFromRealAPI = async () => {
 *   const response = await fetch(`${CONFIG.API_BASE_URL}/posts`, {
 *     headers: {
 *       'Content-Type': 'application/json',
 *       // Add auth token here
 *     }
 *   });
 *   return response.json();
 * };
 */

// ============================================
// EXAMPLE: Using .env File (Advanced)
// ============================================

/**
 * If you want to use environment variables:
 * 
 * 1. Install: npm install react-native-dotenv
 * 
 * 2. Create .env file in project root:
 *    API_BASE_URL=https://your-api.com/v1
 *    USE_FAKE_DATA=false
 *    DEBUG_MODE=false
 * 
 * 3. Import in config.js:
 *    import { API_BASE_URL, USE_FAKE_DATA } from '@env';
 * 
 * This is more secure for production!
 */
