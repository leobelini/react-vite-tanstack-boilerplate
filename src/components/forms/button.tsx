import { Button as ButtonComponent } from '../ui/button'
import type { Props as ButtonProps } from '../ui/button'
import { useFormContext } from './context'

function Button(props: ButtonProps) {
  const form = useFormContext()

  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => <ButtonComponent disabled={isSubmitting} {...props} />}
    </form.Subscribe>
  )
}

export { Button }
