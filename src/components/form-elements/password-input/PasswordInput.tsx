'use client'

import classNames from 'classnames'
import {
  type PasswordInput as PasswordInputModule,
  type PasswordInputTranslations
} from 'nhsuk-frontend'
import {
  type RefAttributes,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react'

import { Button, type ButtonProps } from '#components/form-elements/button/index.js'
import {
  TextInput,
  type TextInputElementProps
} from '#components/form-elements/text-input/index.js'
import { useFormGroup } from '#util/hooks/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'

export interface PasswordInputElementProps extends TextInputElementProps {
  showPasswordText?: string
  showPasswordAriaLabelText?: string
  buttonProps?: ButtonProps & RefAttributes<HTMLButtonElement>
  i18n?: PasswordInputTranslations
}

export type PasswordInputProps = PasswordInputElementProps &
  Omit<FormElementProps, 'fieldsetProps' | 'legend' | 'legendProps'>

const PasswordInputButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, ...rest }, forwardedRef) => (
    <Button
      className={classNames(
        'nhsuk-password-input__toggle nhsuk-js-password-input-toggle',
        className
      )}
      type="button"
      secondary={!(rest.secondarySolid || rest.reverse || rest.warning || rest.login)}
      small
      hidden
      ref={forwardedRef}
      {...rest}
    >
      {children}
    </Button>
  )
)

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ buttonProps, formGroupProps, i18n = {}, ...props }, forwardedRef) => {
    const { showPasswordText, showPasswordAriaLabelText, ...rest } = props
    const { id, name, className, autoComplete, ...childRest } = rest

    const formGroup = useFormGroup({ id, name })

    const moduleRef = useRef<HTMLDivElement>(null)
    const importRef = useRef<Promise<void>>(null)
    const [instanceError, setInstanceError] = useState<Error>()
    const [instance, setInstance] = useState<PasswordInputModule>()

    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    useImperativeHandle(formGroupProps?.ref, () => moduleRef.current!, [moduleRef])

    useEffect(() => {
      if (!moduleRef.current || importRef.current || instance) {
        return
      }

      importRef.current = import('nhsuk-frontend')
        .then(({ PasswordInput }) => setInstance(new PasswordInput(moduleRef.current, { i18n })))
        .catch(setInstanceError)
    }, [moduleRef, importRef, instance, i18n])

    if (instanceError) {
      throw instanceError
    }

    return (
      <TextInput
        {...childRest}
        formGroupProps={{
          ...formGroupProps,
          'className': classNames('nhsuk-password-input', formGroupProps?.className),
          'data-module': 'nhsuk-password-input',
          'ref': moduleRef,
          'afterInput': (
            <>
              <PasswordInputButton
                aria-controls={formGroup.id}
                aria-label={showPasswordAriaLabelText ?? 'Show password'}
                {...buttonProps}
              >
                {showPasswordText ?? 'Show'}
              </PasswordInputButton>
              {formGroupProps?.afterInput}
            </>
          )
        }}
        className={classNames(
          'nhsuk-password-input__input nhsuk-js-password-input-input',
          className
        )}
        id={formGroup.id}
        name={formGroup.name}
        ref={forwardedRef}
        type="password"
        spellCheck="false"
        autoCapitalize="none"
        autoComplete={autoComplete ?? 'current-password'}
      />
    )
  }
)

PasswordInput.displayName = 'PasswordInput'
PasswordInputButton.displayName = 'PasswordInput.Button'
