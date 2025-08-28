import { appAuthClient } from '../instance'


function logout() {
  return appAuthClient.post(`auth/logout`)
}

export { logout }
