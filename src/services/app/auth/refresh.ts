import { appClient } from '../instance'
import type { SignInResponse } from './sign_in'

function refresh() {
  return appClient.post<SignInResponse>(`auth/refresh`, { credentials: 'include' })
}

export { refresh }
