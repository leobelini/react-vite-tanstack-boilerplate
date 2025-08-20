import { formHook } from '@/components/forms/formHook'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign-up/')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Sign Up' }],
  }),
})

function RouteComponent() {
  const form = formHook.useAppForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      passwordConfirm: '',
    },
    onSubmit: (v) => {
      console.log({ v })
    },
  })

  return (
    <div>
      <div className="text-center">
        <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight first:mt-0">
          Cadastrar
        </h2>
      </div>

      <form.AppForm>
        <form.Form className="space-y-6">
          <form.AppField
            name="name"
            children={(f) => (
              <f.Input
                label={{ text: 'Nome' }}
                input={{ placeholder: 'Nome', required: true }}
              />
            )}
          />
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
          <form.AppField
            name="passwordConfirm"
            children={(f) => (
              <f.Input
                label={{ text: 'Confirmação da senha' }}
                input={{
                  placeholder: 'Senha',
                  type: 'password',
                  required: true,
                }}
              />
            )}
          />
          <p className="text-sm text-muted-foreground text-right">
            Já tem cadastro?{' '}
            <Link to="/sign-up" className="text-teal-500 font-medium">
              Clique aqui
            </Link>{' '}
            para entrar.
          </p>
          <div className="flex items-center flex-col space-y-6">
            <form.Button className="w-min px-10" type="submit">
              Cadastrar
            </form.Button>
          </div>
        </form.Form>
      </form.AppForm>
    </div>
  )
}
