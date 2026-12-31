'use client'

import classNames from 'classnames'
import { type ComponentPropsWithoutRef, forwardRef } from 'react'

import { FormGroup } from '#components/utils/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'

export type TextareaElementProps = ComponentPropsWithoutRef<'textarea'>

export type TextareaProps = TextareaElementProps &
  Omit<FormElementProps, 'fieldsetProps' | 'legend' | 'legendProps'>

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ children, ...props }, forwardedRef) => (
    <FormGroup<TextareaProps, 'textarea'> inputType="textarea" {...props}>
      {({ error, ...childProps }) => {
        const {
          className,
          id,
          name,
          rows,
          spellCheck,
          disabled,
          'aria-describedby': ariaDescribedBy,
          autoComplete,
          ...childRest
        } = childProps

        return (
          <>
            <textarea
              className={classNames(
                'nhsuk-textarea',
                { 'nhsuk-textarea--error': error },
                className
              )}
              id={id}
              name={name}
              rows={rows}
              spellCheck={spellCheck}
              disabled={disabled}
              aria-describedby={ariaDescribedBy}
              autoComplete={autoComplete}
              ref={forwardedRef}
              {...childRest}
            />
            {children}
          </>
        )
      }}
    </FormGroup>
  )
)

Textarea.displayName = 'Textarea'
