import { formHook } from '@/components/forms/formHook'
import { serviceApp } from '@/services'
import type { ResetPasswordType } from '@/services/app/auth/reset-password'
import { useMutation } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useCallback } from 'react'
import { toast } from 'sonner'
import z from 'zod'

const formSchema = z
  .object({
    password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
    passwordConfirm: z.string().min(6, 'Confirmação de senha é obrigatória'),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'As senhas não conferem',
  })

export const Route = createFileRoute('/_auth/password-recovery/$token')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Password recovery' }],
  }),
})

function RouteComponent() {
  const { token } = Route.useParams()
  const navigate = Route.useNavigate()

  const form = formHook.useAppForm({
    defaultValues: {
      password: '',
      passwordConfirm: '',
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: (v) => {
      const { value } = v
      mutate({
        password: value.password,
      })
    },
  })

  const onSuccess = useCallback(() => {
    form.reset()
    toast.success('Alteração de senha realizada com sucesso!')
    navigate({ to: '/sign-in' })
  }, [form])

  const onError = useCallback((error: any) => {
    toast.error(
      `Erro ao alterar a senha: ${error.message || 'Tente novamente mais tarde.'}`,
    )
  }, [])

  const { mutate } = useMutation({
    mutationFn: (body: ResetPasswordType) =>
      serviceApp.auth.resetPassword(token, body),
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
