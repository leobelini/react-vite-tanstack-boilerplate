import { appClient } from '../instance'

export type ResetPasswordType = {
  password: string
}

function resetPassword(token: string, body: ResetPasswordType) {
  return appClient.put(`auth/reset-password/${token}`, { json: body }).json()
}

export { resetPassword }
