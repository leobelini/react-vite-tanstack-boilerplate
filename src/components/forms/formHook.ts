import { createFormHook } from '@tanstack/react-form'
import { Input } from './input'
import { fieldContext, formContext } from './context'
import { Button } from './button'
import { Form } from './form'

const formHook = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    Input,
  },
  formComponents: {
    Button,
    Form,
  },
})

export { formHook }
