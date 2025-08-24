import { appAuthClient } from '../instance'

export type MeResponse = {
  user_id: string
}

function me() {
  return appAuthClient.get<MeResponse>(`auth/me`).json()
}

export { me }
