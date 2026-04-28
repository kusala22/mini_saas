import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = localStorage.getItem('token')

    if (error.response?.status === 401 && token) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }

    return Promise.reject(error)
  },
)

export async function signup(email, password) {
  const response = await api.post('/auth/signup', { email, password })
  return response.data
}

export async function login(email, password) {
  const response = await api.post('/auth/login', { email, password })
  return response.data
}

export async function getTasks() {
  const response = await api.get('/tasks')
  return response.data
}

export async function createTask(title, description) {
  const response = await api.post('/tasks', { title, description })
  return response.data
}

export async function updateTask(id, data) {
  const response = await api.put(`/tasks/${id}`, data)
  return response.data
}

export async function deleteTask(id) {
  const response = await api.delete(`/tasks/${id}`)
  return response.data
}

export default api
