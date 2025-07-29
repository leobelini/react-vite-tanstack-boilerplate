import { Separator } from '@/components/ui/separator'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="h-screen w-screen bg-emerald-800 dark:bg-emerald-900 flex justify-end">
      <div className="w-full h-full md:w-1/2 lg:w-2/5 xl:w-1/2 2xl:w-1/3 px-8 flex bg-neutral-100 dark:bg-neutral-900">
        <div className="flex flex-col flex-1 justify-center w-fit">
          <div className="text-center">
            <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
              Cashly
            </h1>
          </div>
          <Separator className="my-4" />
          <Outlet />
        </div>
      </div>
    </div>
  )
}
