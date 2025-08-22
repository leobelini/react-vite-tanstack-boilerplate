import { appClient } from '../instance'

export type CreateUserType = {
  name: string
  email: string
  password: string
}

function createUser(user: CreateUserType) {
  return appClient.post(`user`, { json: user }).json()
}

export { createUser }
