import { useTheme } from '@/components/ui/theme-provider'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign-in')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Sign In' }],
  }),
})

function RouteComponent() {
  const { theme } = useTheme()

  return <div>{theme}</div>
}
