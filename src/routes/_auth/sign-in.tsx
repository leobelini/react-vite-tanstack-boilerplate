import { formHook } from '@/components/forms/formHook'
import { authStorage } from '@/lib/auth'
import { serviceApp } from '@/services'
import type { SignInResponse } from '@/services/app/auth/sign_in'
import { useMutation } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useCallback } from 'react'
import { toast } from 'sonner'
import z from 'zod'

const formSchema = z.object({
  email: z.string().email('E-mail inválido').min(1, 'E-mail é obrigatório'),
  password: z.string().min(1, 'Senha é obrigatória'),
})

export const Route = createFileRoute('/_auth/sign-in')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Sign In' }],
  }),
})

function RouteComponent() {
  const navigate = Route.useNavigate()
  const form = formHook.useAppForm({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: (v) => {
      const { value } = v
      mutate({
        email: value.email,
        password: value.password,
      })
    },
  })

  const onSuccess = useCallback(
    (data: SignInResponse) => {
      authStorage.setToken(data.token)
      navigate({ to: '/app' })
    },
    [form],
  )

  const onError = useCallback((error: any) => {
    console.log({ error })
    toast.error(
      error?.response?.data?.message ||
        'Erro ao entrar. Verifique suas credenciais.',
    )
  }, [])

  const { mutate } = useMutation({
    mutationFn: serviceApp.auth.signIn,
    onSuccess: onSuccess,
    onError: onError,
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
