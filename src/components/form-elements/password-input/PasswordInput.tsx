'use client'

import classNames from 'classnames'
import {
  type PasswordInput as PasswordInputModule,
  type PasswordInputTranslations
} from 'nhsuk-frontend'
import {
  type ComponentPropsWithRef,
  type ComponentPropsWithoutRef,
  type FC,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react'

import { Button } from '#components/form-elements/button/index.js'
import { FormGroup } from '#components/utils/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'
import { type InputWidth } from '#util/types/NHSUKTypes.js'

export interface PasswordInputElementProps extends ComponentPropsWithoutRef<'input'> {
  width?: InputWidth
  showPasswordText?: string
  showPasswordAriaLabelText?: string
  buttonProps?: ComponentPropsWithRef<'button'>
  i18n?: PasswordInputTranslations
}

export type PasswordInputProps = PasswordInputElementProps &
  Omit<FormElementProps, 'fieldsetProps' | 'legend' | 'legendProps'>

const PasswordInputButton = forwardRef<HTMLButtonElement, ComponentPropsWithoutRef<'button'>>(
  ({ children, className, ...rest }, forwardedRef) => (
    <Button
      className={classNames(
        'nhsuk-password-input__toggle nhsuk-js-password-input-toggle',
        className
      )}
      type="button"
      secondary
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
      <FormGroup<PasswordInputProps, 'input'>
        {...rest}
        formGroupProps={{
          ...formGroupProps,
          'className': classNames('nhsuk-password-input', formGroupProps?.className),
          'data-module': 'nhsuk-password-input',
          'ref': moduleRef
        }}
      >
        {({ id, className, error, width, autoComplete, ...restRenderProps }) => (
          <input
            className={classNames(
              'nhsuk-input',
              { [`nhsuk-input--width-${width}`]: width },
              { 'nhsuk-input--error': error },
              'nhsuk-password-input__input nhsuk-js-password-input-input',
              className
            )}
            id={id}
            ref={forwardedRef}
            type="password"
            spellCheck="false"
            autoCapitalize="none"
            autoComplete={autoComplete ?? 'current-password'}
            key={id}
            {...restRenderProps}
          />
        )}
        {({ id }) => (
          <PasswordInputButton
            aria-controls={id}
            aria-label={showPasswordAriaLabelText ?? 'Show password'}
            key={`${id}-button`}
            {...buttonProps}
          >
            {showPasswordText ?? 'Show'}
          </PasswordInputButton>
        )}
      </FormGroup>
    )
  }
)

PasswordInput.displayName = 'PasswordInput'
PasswordInputButton.displayName = 'PasswordInput.Button'
