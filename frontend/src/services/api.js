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

// Admin APIs
export const adminAPI = {
    createStudent: (data) => api.post('/admin/students', data),
    createProfessor: (data) => api.post('/admin/professors', data),
    createCourse: (data) => api.post('/admin/courses', data),
};

// Auth APIs
export const authAPI = {
    mockLogin: () => api.get('/login/mock'),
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
        window.location.href = 'http://localhost:5173/login';
    },
};

export default api;
