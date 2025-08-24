import ky from 'ky'
import { refresh } from './auth/refresh'
import { authStorage } from '@/lib/auth'

const appClient = ky.create({
  prefixUrl: import.meta.env.VITE_API_APP,
  throwHttpErrors: false,
  hooks: {
    afterResponse: [
      async (_request, _options, response) => {
        if (response.ok) return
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

let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;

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
        // Se o access expirou → tenta refresh
        if (response.status === 401) {
          // evita várias chamadas de refresh ao mesmo tempo
          if (!isRefreshing) {
            isRefreshing = true;
            refreshPromise = (async () => {
              try {
                const res = await refresh();

                if (!res.ok) return null;
                const data = await res.json();
                const newToken = data.token;
                if (newToken) {
                  authStorage.setToken(newToken);
                  return newToken;
                }
                return null;
              } finally {
                isRefreshing = false;
              }
            })();
          }

          const newToken = await refreshPromise;

          if (newToken) {
            // repete a requisição original com o novo token
            request.headers.set("Authorization", `Bearer ${newToken}`);
            return appAuthClient(request, options);
          } else {
            authStorage.logout();
            window.location.href = "/sign-in";
          }
        }
        return response;
      },
    ],
  },
})

export { appClient, appAuthClient }
