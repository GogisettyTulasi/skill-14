import axios from 'axios'

const API_BASE = '/api/users'

export const registerUser = (data) => axios.post(`${API_BASE}/register`, data)
export const loginUser = (data) => axios.post(`${API_BASE}/login`, data)
export const getUserById = (id) => axios.get(`${API_BASE}/${id}`)
export const getUserByUsername = (username) => axios.get(`${API_BASE}/username/${username}`)
