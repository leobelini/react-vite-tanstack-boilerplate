import ky from 'ky'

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

const appAuthClient = appClient.extend({
  hooks: {
    beforeRequest: [
      async (request) => {
        const token = localStorage.getItem('app-token')
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`)
        }
      },
    ],
  },
})

export { appClient, appAuthClient }
