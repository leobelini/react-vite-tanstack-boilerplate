import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { authStorage } from '@/lib/auth'
import { serviceApp } from '@/services'
import { createFileRoute, Link, Outlet, redirect } from '@tanstack/react-router'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import type { FileRouteTypes } from '@/routeTree.gen'
import { Separator } from '@/components/ui/separator'
import { useCallback } from 'react'

const routes: { route: FileRouteTypes['to']; name: string }[] = [
  { route: '/app', name: 'Home' },
  { route: '/app', name: 'Transações' },
  { route: '/app', name: 'Contas' },
  { route: '/app', name: 'Categorias' },
  { route: '/app', name: 'Entidades' },
]

export const Route = createFileRoute('/app')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | APP' }],
  }),
  beforeLoad: async () => {
    const token = authStorage.getToken()
    if (!token) throw redirect({ to: '/sign-in' })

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
  const navigate = Route.useNavigate()

  const logout = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
      e.preventDefault()
      authStorage.logout().finally(() => navigate({ to: '/sign-in' }))
    },
    [],
  )
  return (
    <div>
      <div className="p-4 border-b mb-4 sm:justify-end flex flex-col items-end sm:items-start">
        {/* Desktop nav */}
        <NavigationMenu
          className="hidden sm:flex max-w-full justify-between w-full"
          viewport={false}
        >
          <NavigationMenuList className="flex gap-4">
            {routes.map(({ route, name }) => (
              <NavigationMenuItem key={`${route}-${name}`}>
                <NavigationMenuLink asChild>
                  <Link to={route}>{name}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>

          {/* User avatar */}
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>
                <div className="flex items-center gap-2 cursor-pointer">
                  <Avatar>
                    <AvatarImage
                      src="https://github.com/shadcn.png"
                      alt="@shadcn"
                    />
                    <AvatarFallback>LB</AvatarFallback>
                  </Avatar>
                  Léo Belini
                </div>
              </NavigationMenuTrigger>
              <NavigationMenuContent className="right-0 left-auto origin-top-right z-50">
                <ul className="grid w-52 gap-4">
                  <li>
                    <NavigationMenuLink onClick={logout}>
                      Sair
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile hamburger */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="sm:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-4 w-32">
            <NavigationMenu
              className="w-full max-w-full flex flex-col justify-center items-start"
              viewport={false}
            >
              <NavigationMenuList className="flex gap-4 flex-col justify-start items-start">
                {routes.map(({ route, name }) => (
                  <NavigationMenuItem
                    key={`${route}-${name}`}
                    className="w-full"
                  >
                    <NavigationMenuLink asChild>
                      <Link to={route}>{name}</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
              <Separator className="my-5" />
              <div className="mb-2 font-semibold text-center w-full">
                Léo Belini
              </div>
              <NavigationMenuList className="flex gap-4 flex-col justify-start items-start w-24">
                <NavigationMenuItem className="w-full">
                  <NavigationMenuLink asChild>
                    <Link to="." onClick={logout}>
                      Sair
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </SheetContent>
        </Sheet>
      </div>

      <Outlet />
    </div>
  )
}
