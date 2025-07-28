import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className='h-screen w-screen bg-emerald-800 dark:bg-emerald-900'>
    <Outlet />
  </div>
}
