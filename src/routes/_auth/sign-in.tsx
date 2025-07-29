import { formHook } from '@/components/forms/formHook'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign-in')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Sign In' }],
  }),
})

function RouteComponent() {
  const form = formHook.useAppForm({
    defaultValues: {
      email: '',
      password: '',
    },
    onSubmit: (v) => {
      console.log({ v })
    },
  })

  return (
    <div>
      <div className="text-center">
        <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight first:mt-0">
          Entrar
        </h2>
      </div>

      <form.AppForm>
        <form.Form className="space-y-6">
          <form.AppField
            name="email"
            children={(f) => (
              <f.Input
                label={{ text: 'E-mail' }}
                input={{ placeholder: 'E-mail', type: 'email', required: true }}
              />
            )}
          />

          <form.AppField
            name="password"
            children={(f) => (
              <f.Input
                label={{ text: 'Senha' }}
                input={{
                  placeholder: 'Senha',
                  type: 'password',
                  required: true,
                }}
              />
            )}
          />
          <p className="text-sm text-muted-foreground text-right">
            Esqueceu a senha?{' '}
            <Link to="/password-recovery" className="text-teal-500 font-medium">
              Clique aqui
            </Link>{' '}
            para recuperar.
          </p>
          <div className="flex items-center flex-col space-y-6">
            <form.Button className="w-min px-10" type="submit">
              Entrar
            </form.Button>
            <form.Button variant="outline" className="w-min px-10" asChild>
              <Link to="/sign-up">Cadastrar</Link>
            </form.Button>
          </div>
        </form.Form>
      </form.AppForm>
    </div>
  )
}
