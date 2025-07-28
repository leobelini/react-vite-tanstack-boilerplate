import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign-in')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Sign In' }],
  }),
})

function RouteComponent() {

  return <div>
    <div className="text-center">
            <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight first:mt-0">
      Entrar
    </h2>
          </div>

          <form className='space-y-6'>
            <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor="email">E-mail</Label>
      <Input type="email" id="email" placeholder="E-mail" />
    </div>
    <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor="password">Senha</Label>
      <Input type="password" id="password" placeholder="Senha" />
    </div>
      <p className='text-sm text-muted-foreground text-right'>Esqueceu a senha? <Link to='/password-recovery' className='text-teal-500 font-medium'>Clique aqui</Link> para recuperar.</p>
    <div className='flex items-center flex-col space-y-6'>
      <Button className='w-min px-10'>Entrar</Button>
      <Button variant="outline" className='w-min px-10'>Cadastrar</Button>
    </div>
          </form>
  </div>
}
