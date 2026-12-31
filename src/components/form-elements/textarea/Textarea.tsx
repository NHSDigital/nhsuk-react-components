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
      {({ className, error, ...restRenderProps }) => (
        <>
          <textarea
            className={classNames('nhsuk-textarea', { 'nhsuk-textarea--error': error }, className)}
            ref={forwardedRef}
            {...restRenderProps}
          />
          {children}
        </>
      )}
    </FormGroup>
  )
)

Textarea.displayName = 'Textarea'
