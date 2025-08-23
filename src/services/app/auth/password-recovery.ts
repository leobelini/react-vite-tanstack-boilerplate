import { appClient } from '../instance'

export type PasswordRecoveryType = {
  email: string
}

function passwordRecovery(body: PasswordRecoveryType) {
  return appClient.post(`auth/password-recovery`, { json: body }).json()
}

export { passwordRecovery }
