import { appClient } from '../instance'

function signUpConfirm(token: string) {
  return appClient.put(`sign-up-confirm/${token}`)
}

export { signUpConfirm }
