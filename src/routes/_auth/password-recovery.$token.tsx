import { formHook } from '@/components/forms/formHook'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/password-recovery/$token')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Password recovery' }],
  }),
})

function RouteComponent() {
  const form = formHook.useAppForm({
    defaultValues: {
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
          Recuperar senha
        </h2>
      </div>

      <form.AppForm>
        <form.Form className="space-y-6">
          <form.AppField
            name="password"
            children={(f) => (
              <f.Input
                label={{ text: 'Nova senha' }}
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
                label={{ text: 'Confirmação da nova senha' }}
                input={{
                  placeholder: 'Senha',
                  type: 'password',
                  required: true,
                }}
              />
            )}
          />

          

          <div className="flex items-center flex-col space-y-6">
            <form.Button className="w-min px-10" type="submit">
              Alterar
            </form.Button>
          </div>
        </form.Form>
      </form.AppForm>
    </div>
  )
}
