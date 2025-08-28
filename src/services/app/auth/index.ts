import { logout } from './logout'
import { me } from './me'
import { passwordRecovery } from './password-recovery'
import { refresh } from './refresh'
import { resetPassword } from './reset-password'
import { signUpConfirm } from './sign-up-confirm'
import { signIn } from './sign_in'

const auth = {
  passwordRecovery,
  resetPassword,
  signIn,
  signUpConfirm,
  me,
  refresh,
  logout,
}

export { auth }
