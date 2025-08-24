import { appClient } from '../instance'

export type SignInType = {
  email: string
  password: string
}

export type SignInResponse = {
  token: string
}

function signIn(body: SignInType) {
  return appClient.post<SignInResponse>(`auth/sign-in`, { json: body }).json()
}

export { signIn }
