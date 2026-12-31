'use client'

import classNames from 'classnames'
import { type ComponentPropsWithoutRef, type FC, forwardRef } from 'react'

import { FormGroup } from '#components/utils/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'
import { type InputWidth } from '#util/types/NHSUKTypes.js'

export interface TextInputElementProps extends ComponentPropsWithoutRef<'input'> {
  width?: InputWidth
  code?: boolean
  prefix?: string
  suffix?: string
}

export type TextInputProps = TextInputElementProps &
  Omit<FormElementProps, 'fieldsetProps' | 'legend' | 'legendProps'>

const TextInputPrefix: FC<Pick<TextInputProps, 'prefix'>> = ({ prefix }) => (
  <div className="nhsuk-input-wrapper__prefix" aria-hidden="true">
    {prefix}
  </div>
)

const TextInputSuffix: FC<Pick<TextInputProps, 'suffix'>> = ({ suffix }) => (
  <div className="nhsuk-input-wrapper__suffix" aria-hidden="true">
    {suffix}
  </div>
)

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ prefix, suffix, formGroupProps, ...props }, forwardedRef) => (
    <FormGroup<TextInputProps, 'input'>
      {...props}
      formGroupProps={{
        ...formGroupProps,

        // Prevent form group 'beforeInput' overriding prefix
        beforeInput:
          formGroupProps?.beforeInput || prefix ? (
            <>
              {formGroupProps?.beforeInput}
              {prefix ? <TextInputPrefix prefix={prefix} /> : null}
            </>
          ) : undefined,

        // Prevent form group 'afterInput' overriding suffix
        afterInput:
          formGroupProps?.afterInput || suffix ? (
            <>
              {formGroupProps?.afterInput}
              {suffix ? <TextInputSuffix suffix={suffix} /> : null}
            </>
          ) : undefined
      }}
    >
      {({ width, code, error, prefix, suffix, ...childProps }) => {
        const {
          className,
          id,
          name,
          type = 'text',
          spellCheck,
          disabled,
          'aria-describedby': ariaDescribedBy,
          autoComplete,
          autoCapitalize,
          pattern,
          placeholder,
          inputMode,
          ...childRest
        } = childProps

        return (
          <input
            className={classNames(
              'nhsuk-input',
              { [`nhsuk-input--width-${width}`]: width },
              { 'nhsuk-input--code': code },
              { 'nhsuk-input--error': error },
              className
            )}
            id={id}
            name={name}
            type={type}
            spellCheck={spellCheck}
            disabled={disabled}
            aria-describedby={ariaDescribedBy}
            autoComplete={autoComplete}
            autoCapitalize={autoCapitalize}
            pattern={pattern}
            placeholder={placeholder}
            inputMode={inputMode}
            ref={forwardedRef}
            {...childRest}
          />
        )
      }}
    </FormGroup>
  )
)

TextInput.displayName = 'TextInput'
