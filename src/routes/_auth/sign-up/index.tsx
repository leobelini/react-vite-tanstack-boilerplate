import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { formHook } from '@/components/forms/formHook'
import z from 'zod'
import { serviceApp } from '@/services'
import { useMutation } from '@tanstack/react-query'
import { useCallback } from 'react'
import { toast } from 'sonner'

const formSchema = z
  .object({
    name: z.string().min(1, 'Nome é obrigatório'),
    email: z.string().email('E-mail inválido').min(1, 'E-mail é obrigatório'),
    password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
    passwordConfirm: z.string().min(6, 'Confirmação de senha é obrigatória'),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'As senhas não conferem',
  })

export const Route = createFileRoute('/_auth/sign-up/')({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: 'Cashly | Sign Up' }],
  }),
})

function RouteComponent() {
  const navigate = useNavigate()

  const form = formHook.useAppForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      passwordConfirm: '',
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async (v) => {
      const { value } = v
      mutate({
        email: value.email,
        name: value.name,
        password: value.password,
      })
    },
  })

  const onSuccessCreateUser = useCallback(() => {
    form.reset()
    toast.success(
      'Cadastro realizado com sucesso! Verifique seu e-mail para confirmar.',
    )
    navigate({ to: '/sign-in' })
  }, [form])

  const onErrorCreateUser = useCallback((error: any) => {
    toast.error(
      `Erro ao criar usuário: ${error.message || 'Tente novamente mais tarde.'}`,
    )
  }, [])

  const { mutate } = useMutation({
    mutationFn: serviceApp.user.createUser,
    onSuccess: onSuccessCreateUser,
    onError: onErrorCreateUser,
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
