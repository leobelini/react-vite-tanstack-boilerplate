import { appAuthClient } from '../instance'

export type MeResponse = {
  id: string
  name: string
  email: string
}

function me() {
  return appAuthClient.get<MeResponse>(`auth/me`).json()
}

export { me }
