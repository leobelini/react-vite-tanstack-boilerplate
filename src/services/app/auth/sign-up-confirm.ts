import { appClient } from '../instance'

function signUpConfirm(token: string) {
  return appClient.put(`auth/sign-up-confirm/${token}`)
}

export { signUpConfirm }
