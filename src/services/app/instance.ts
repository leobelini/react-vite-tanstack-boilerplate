import ky from 'ky'
import { refresh } from './auth/refresh'
import { authStorage } from '@/lib/auth'

const prefixUrl = import.meta.env.VITE_API_APP

const appClient = ky.create({
  prefixUrl: prefixUrl,
  throwHttpErrors: false,
  credentials: 'include',
  hooks: {
    afterResponse: [
      async (_request, _options, response) => {
        if (response.ok) return
        if ( response.status === 401) return
        
        let message = 'Erro desconhecido'
        try {
          const data: any = await response.json()
          message = data.message || message
        } catch {
          throw new Error(message)
        }
        throw new Error(message)
      },
    ],
  },
})

let isRefreshing = false

const refreshPromise = async () => {
  try {
    const res = await refresh()

    if (!res.ok) return null
    const data = await res.json()
    const newToken = data.token
    if (newToken) {
      authStorage.setToken(newToken)
      return newToken
    }
    return null
  } finally {
    isRefreshing = false
  }
}

const appAuthClient = appClient.extend({
  hooks: {
    beforeRequest: [
      async (request) => {
        const token = authStorage.getToken()
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`)
        }
      },
    ],
    afterResponse: [
      async (request, options, response) => {
        if (response.status === 401) {
          if (!isRefreshing) {
            isRefreshing = true

            const newToken = await refreshPromise()

            if (newToken) {
              const url = request.url.replace(prefixUrl, "");
              return appAuthClient(url, {
                ...options,
                headers: {
                  ...Object.fromEntries(request.headers),
                  Authorization: `Bearer ${newToken}`,
                },
              })
            } else {
              authStorage.logout()
              window.location.href = '/sign-in'
            }
          }
        }
        return response
      },
    ],
  },
})

export { appClient, appAuthClient }
