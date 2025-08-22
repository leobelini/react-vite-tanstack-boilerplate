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

export { appClient }
