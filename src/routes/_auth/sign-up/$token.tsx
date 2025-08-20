import { Button } from '@/components/ui/button'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign-up/$token')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Sign Up Confirm' }],
  }),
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
          <Link to="/sign-in" >
            Entrar
          </Link>
        </Button>
      </div>

    </div>
  )
}
