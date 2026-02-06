import axios from 'axios';

// Use environment variable for production, fallback to localhost for development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5020';

axios.defaults.baseURL = API_URL;

// Configure axios to send cookies with requests
axios.defaults.withCredentials = true;

// Add interceptor to inject admin passcode and user identification
axios.interceptors.request.use((config) => {
    // Admin Passcode
    const passcode = sessionStorage.getItem('admin_passcode');
    if (passcode) {
        config.headers['X-Admin-Passcode'] = passcode;
    }

    // Simple User Identification (localStorage)
    const user = localStorage.getItem('user');
    if (user) {
        const parsedUser = JSON.parse(user);
        config.headers['X-User-Id'] = parsedUser._id;
    }

    return config;
});

export default axios;
