import type { ComponentPropsWithoutRef } from 'react'
import { useFormContext } from './context'

function Form(props: ComponentPropsWithoutRef<'form'>) {
  const form = useFormContext()

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
      {...props}
    >
      {props.children}
    </form>
  )
}

export { Form }
