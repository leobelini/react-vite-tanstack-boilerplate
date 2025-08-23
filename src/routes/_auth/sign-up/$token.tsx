import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { serviceApp } from '@/services'

export const Route = createFileRoute('/_auth/sign-up/$token')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Sign Up Confirm' }],
  }),
  beforeLoad: async ({ params }) => {
    const { token } = params
    if (!token) throw redirect({ to: '/sign-in' })

    try {
      await serviceApp.auth.signUpConfirm(token) // faz a verificação no servidor
    } catch (err) {
      throw redirect({ to: '/sign-in' })
    }
  },
})

function RouteComponent() {
  return (
    <div>
      <div className="text-center">
        <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight first:mt-0">
          Cadastro confirmado
        </h2>
      </div>

      <div className="flex justify-center items-center flex-col gap-4">
        <p className="text-center">
          Seu cadastro foi confirmado com sucesso!
          <br />
          Clique no bot&atilde;o abaixo para entrar
        </p>
        <Button asChild size="lg">
          <Link to="/sign-in">Entrar</Link>
        </Button>
      </div>
    </div>
  )
}
