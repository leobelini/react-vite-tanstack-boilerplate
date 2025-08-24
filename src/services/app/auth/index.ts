import { me } from './me'
import { passwordRecovery } from './password-recovery'
import { resetPassword } from './reset-password'
import { signUpConfirm } from './sign-up-confirm'
import { signIn } from './sign_in'

const auth = {
  passwordRecovery,
  resetPassword,
  signIn,
  signUpConfirm,
  me,
}

export { auth }
