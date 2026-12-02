import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' }
})

export const authService = {
  login,
  register
}

async function login(payload) {
  const response = await api.post('/auth/login', payload);
  return response.data
}

async function register(payload) {
  const response = await api.post('/auth/register', payload);
  return response.data
}

export default authService
