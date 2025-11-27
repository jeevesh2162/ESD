import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Course APIs
export const courseAPI = {
    getAllCourses: () => api.get('/courses'),
    getSelection: () => api.get('/courses/selection'),
    submitSelection: (courseIds) => api.post('/courses/selection', { courseIds }),
    getCurrentUser: () => api.get('/courses/me'),
};

// Student APIs
export const studentAPI = {
    getCompletedCourses: () => api.get('/student/completed'),
};

// Auth APIs
export const authAPI = {

    logout: async () => {
        try {
            // Call backend logout to destroy session
            await fetch('/logout', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
        } catch (error) {
            console.error('Logout error:', error);
        }
        // Always redirect to frontend login page
        window.location.href = 'http://localhost:5174/login';
    },
};

export default api;
