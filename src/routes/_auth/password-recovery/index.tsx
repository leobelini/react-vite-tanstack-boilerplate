import { formHook } from '@/components/forms/formHook'
import { serviceApp } from '@/services'
import { useMutation } from '@tanstack/react-query'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useCallback } from 'react'
import { toast } from 'sonner'
import z from 'zod'

const formSchema = z.object({
  email: z.string().email('E-mail inválido').min(1, 'E-mail é obrigatório'),
})

export const Route = createFileRoute('/_auth/password-recovery/')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Password recovery' }],
  }),
})

function RouteComponent() {
  const navigate = useNavigate()

  const form = formHook.useAppForm({
    defaultValues: {
      email: '',
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async (v) => {
      const { value } = v
      mutate({
        email: value.email,
      })
    },
  })

  const onSuccess = useCallback(() => {
    form.reset()
    toast.success('Solicitação de recuperação enviada! Verifique seu e-mail.')
    navigate({ to: '/sign-in' })
  }, [form])

  const onError = useCallback((error: any) => {
    toast.error(
      `Erro ao solicitar alteração de senha: ${error.message || 'Tente novamente mais tarde.'}`,
    )
  }, [])

  const { mutate } = useMutation({
    mutationFn: serviceApp.auth.passwordRecovery,
    onSuccess: onSuccess,
    onError: onError,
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
            name="email"
            children={(f) => (
              <f.Input
                label={{ text: 'E-mail' }}
                input={{ placeholder: 'E-mail', type: 'email', required: true }}
              />
            )}
          />

          <p className="text-sm text-muted-foreground text-right">
            Lembrou de sua senha?{' '}
            <Link to="/sign-in" className="text-teal-500 font-medium">
              Clique aqui
            </Link>{' '}
            para entrar.
          </p>
          <div className="flex items-center flex-col space-y-6">
            <form.Button className="w-min px-10" type="submit">
              Recuperar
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
