import * as LabelPrimitive from '@radix-ui/react-label'
import { Input as InputComponent } from '../ui/input'
import { Label } from '../ui/label'
import { cn } from '@/lib/utils'
import { useFieldContext, useFormContext } from './context'
import { Fragment } from 'react'
import type { ComponentPropsWithoutRef } from 'react'

type InputProps = {
  input?: ComponentPropsWithoutRef<'input'>
  label?: {
    text?: string
  } & ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
  wrapper?: ComponentPropsWithoutRef<'div'>
}

function Input({ input, label, wrapper }: InputProps) {
  const { name, state, handleBlur, handleChange } = useFieldContext<string>()
  const form = useFormContext()

  const errorMessages = state.meta.isTouched && !state.meta.isValid
    ? state.meta.errors.map((e) => e.message)
    : null

  const inputId = input?.id ?? name
  const errorId = `${inputId}-error`

  return (
    <form.Subscribe selector={(s) => s.isSubmitting}>
      {(isSubmitting) => (
        <div className={cn('grid w-full gap-3', wrapper?.className)} {...wrapper}>
          {label?.text && (
            <Label htmlFor={inputId} {...label}>
              {label.text}
              {input?.required && <span className="text-red-500">*</span>}
            </Label>
          )}
          <InputComponent
            id={inputId}
            value={state.value ?? ''}
            onBlur={handleBlur}
            onChange={(e) => handleChange(e.target.value)}
            required={input?.required}
            readOnly={isSubmitting || input?.readOnly}
            aria-invalid={!!errorMessages}
            aria-describedby={errorMessages ? errorId : undefined}
            {...input}
          />
          {errorMessages && (
            <em id={errorId} className="text-xs text-red-400">
              {errorMessages.map((e) => (
                <Fragment key={e}>
                  {e} <br />
                </Fragment>
              ))}
            </em>
          )}
        </div>
      )}
    </form.Subscribe>
  )
}

export { Input }
