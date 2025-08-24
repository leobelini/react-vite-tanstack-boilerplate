import { authStorage } from '@/lib/auth'
import { serviceApp } from '@/services'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/app')({
  component: RouteComponent,
head: () => ({
    meta: [{ title: 'Cashly | APP' }],
  }),
  beforeLoad: async () => {
    const token = authStorage.getToken()

    if (!token) {
      throw redirect({ to: '/sign-in' })
    }

    try {
      const user = await serviceApp.auth.me()
      if (!user) {
        authStorage.logout()
        throw redirect({ to: '/sign-in' })
      }
      authStorage.login(user)
    } catch (err) {
      authStorage.logout()
      throw redirect({ to: '/sign-in' })
    }
  },
})

function RouteComponent() {
  return <Outlet />
}
