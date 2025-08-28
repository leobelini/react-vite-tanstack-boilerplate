import { serviceApp } from '@/services'
import type { MeResponse } from '@/services/app/auth/me'

const setToken = (token: string) => {
  localStorage.setItem('app-token', token)
}

const getToken = () => {
  return localStorage.getItem('app-token')
}

const login = (user: any) => {
  const userJson = JSON.stringify(user)
  localStorage.setItem('app-user', userJson)
}

const logout = async () => {
  try {
    return await serviceApp.auth.logout()
  } finally {
    localStorage.removeItem('app-token')
    localStorage.removeItem('app-user')
  }
}

const getUser = (): MeResponse | null => {
  const userJson = localStorage.getItem('app-user')
  if (!userJson) return null
  try {
    const user = JSON.parse(userJson)
    return user
  } catch (err) {
    return null
  }
}
export const authStorage = {
  setToken,
  getToken,
  login,
  logout,
  getUser,
}
