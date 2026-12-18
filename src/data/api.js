import axios from 'axios'

// const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001'
const BASE_URL = import.meta.env.VITE_API_URL || 'https://soulcheck-admin-backend.onrender.com'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('adminToken')
      if (window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login'
      }
    }
    return Promise.reject(error)
  }
)

export const login = (email, password) =>
  api.post('/api/admin/auth/login', { email, password })

export const getMe = () => api.get('/api/admin/auth/me')

export const forgotPassword = (email) =>
  api.post('/api/admin/auth/forgot-password', { email })

export const resetPassword = (data) =>
  api.post('/api/admin/auth/reset-password', data)

export const changePassword = (data) =>
  api.put('/api/admin/auth/change-password', data)

export const getDashboard = () => api.get('/api/admin/dashboard')

export const approveApplication = (id) =>
  api.patch(`/api/admin/applications/${id}/approve`)

export const declineApplication = (id) =>
  api.patch(`/api/admin/applications/${id}/decline`)

export const getTherapists = (params = {}) =>
  api.get('/api/admin/therapists', { params })

export const createTherapist = (data) =>
  api.post('/api/admin/therapists', data)

export const updateTherapist = (id, data) =>
  api.put(`/api/admin/therapists/${id}`, data)

export const deactivateTherapist = (id) =>
  api.patch(`/api/admin/therapists/${id}/deactivate`)

export const deleteTherapist = (id) =>
  api.delete(`/api/admin/therapists/${id}`)

export const getBlogs = () => api.get('/api/admin/blogs')

export const createBlog = (data) => api.post('/api/admin/blogs', data)

export const updateBlog = (id, data) => api.put(`/api/admin/blogs/${id}`, data)

export const deleteBlog = (id) => api.delete(`/api/admin/blogs/${id}`)

export const getMessages = (filter) =>
  api.get('/api/admin/messages', {
    params: filter && filter !== 'All' ? { status: filter } : {},
  })

export const replyMessage = (id, data) =>
  api.post(`/api/admin/messages/${id}/reply`, data)

export const resolveMessage = (id) =>
  api.patch(`/api/admin/messages/${id}/resolve`)

export const getSubscribers = () => api.get('/api/admin/subscribers')

export default api