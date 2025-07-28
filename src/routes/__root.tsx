import {
  HeadContent,
  Outlet,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import TanStackQueryLayout from '../integrations/tanstack-query/layout.tsx'

import type { QueryClient } from '@tanstack/react-query'
import ShadcnAddition from '@/integrations/shadcn/layout.tsx'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => (
    <>
      <HeadContent />

      <Outlet />
      <TanStackRouterDevtools />
      <TanStackRouterDevtools />
      <TanStackQueryLayout />
      <ShadcnAddition />
    </>
  ),
})
