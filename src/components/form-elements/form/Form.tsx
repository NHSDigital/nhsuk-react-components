'use client'

import { type ComponentPropsWithoutRef, type FC, useMemo } from 'react'

import { FormContext, type IFormContext } from './FormContext.js'

export type FormProps = ComponentPropsWithoutRef<'form'> & {
  disableErrorFromComponents?: boolean
}

export const Form: FC<FormProps> = ({ disableErrorFromComponents, ...rest }) => {
  const contextValue = useMemo<IFormContext>(
    () => ({ disableErrorFromComponents: Boolean(disableErrorFromComponents) }),
    [disableErrorFromComponents]
  )

  return (
    <FormContext.Provider value={contextValue}>
      <form {...rest} noValidate />
    </FormContext.Provider>
  )
}

Form.displayName = 'Form'
