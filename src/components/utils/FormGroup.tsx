'use client'

import classNames from 'classnames'
import {
  Children,
  type ComponentPropsWithoutRef,
  type ElementType,
  type JSX,
  type ReactNode,
  useContext,
  useEffect
} from 'react'

import { ErrorMessage } from '#components/form-elements/error-message/index.js'
import { Fieldset } from '#components/form-elements/fieldset/index.js'
import { useFormContext } from '#components/form-elements/form/index.js'
import { HintText } from '#components/form-elements/hint-text/index.js'
import { Label } from '#components/form-elements/label/index.js'
import { Legend } from '#components/form-elements/legend/index.js'
import { useFormGroup } from '#util/hooks/index.js'
import {
  type FormElementProps,
  type FormElementRenderProps,
  type FormElementType
} from '#util/types/FormTypes.js'

import { FormGroupContext, type IFormGroupContext } from './FormGroupContext.js'

export type FormGroupProps<
  P extends ComponentPropsWithoutRef<T>,
  T extends ElementType
> = FormElementProps & {
  children:
    | ((props: FormElementRenderProps<P, T>) => ReactNode)
    | ((props: FormElementRenderProps<P, T>) => ReactNode)[]
  inputType?: FormElementType
}

export const FormGroup = <P extends ComponentPropsWithoutRef<T>, T extends ElementType>({
  children,
  inputType = 'input',
  hint,
  label,
  legend,
  legendProps,
  fieldsetProps,
  labelProps,
  error,
  hintProps,
  errorProps,
  formGroupProps,
  inputWrapperProps,
  id,
  name,
  ...rest
}: FormGroupProps<P, T>): JSX.Element => {
  const { registerComponent, passError } = useContext<IFormGroupContext>(FormGroupContext)
  const { disableErrorFromComponents } = useFormContext()
  const formGroup = useFormGroup({ id, name, inputType })

  const elementID = formGroup.id
  const labelID = labelProps?.id || `${elementID}--label`
  const errorID = errorProps?.id || `${elementID}--error-message`
  const hintID = hintProps?.id || `${elementID}--hint`

  const hasFieldset = !!(legend || legendProps || fieldsetProps)
  const hasError = !disableErrorFromComponents && !!error

  // Build list of IDs for aria-describedby
  let { 'aria-describedby': ariaDescribedBy } = rest
  const ariaDescribedByIds = ariaDescribedBy ? [ariaDescribedBy] : []

  // Only show error message when error is not true
  const errorMessage = error !== true ? error : undefined

  // Prepend with existing fieldset aria-describedby IDs
  if (hasFieldset && fieldsetProps?.['aria-describedby']) {
    ariaDescribedByIds.unshift(...fieldsetProps['aria-describedby'].trim().split(/\s+/))
  }

  // Add optional hint ID
  if (hint && !ariaDescribedByIds.includes(hintID)) {
    ariaDescribedByIds.push(hintID)
  }

  // Add optional error ID
  if (hasError && errorMessage && !ariaDescribedByIds.includes(errorID)) {
    ariaDescribedByIds.push(errorID)
  }

  // Update aria-describedby with new IDs
  ariaDescribedBy = ariaDescribedByIds.join(' ') || undefined

  const { beforeInput, afterInput, ...formGroupRest } = formGroupProps ?? {}

  const childProps = {
    ...rest,
    error,
    'id': elementID,
    'name': formGroup.name,
    'aria-describedby': !hasFieldset ? ariaDescribedBy : undefined
  } as FormElementRenderProps<P, T>

  useEffect(() => {
    passError(elementID, disableErrorFromComponents ? false : Boolean(error))
    return () => passError(elementID, false)
  }, [disableErrorFromComponents, elementID, error, passError])

  useEffect(() => {
    registerComponent(elementID)
    return () => registerComponent(elementID, true)
  }, [elementID, registerComponent])

  const input = (
    <>
      {beforeInput}
      {Array.isArray(children)
        ? Children.toArray(children.map((child) => child(childProps)))
        : children(childProps)}
      {afterInput}
    </>
  )

  return (
    <div
      {...formGroupRest}
      className={classNames(
        'nhsuk-form-group',
        { 'nhsuk-form-group--error': hasError },
        formGroupRest.className
      )}
    >
      {hasFieldset ? (
        <Fieldset {...fieldsetProps} aria-describedby={ariaDescribedBy}>
          <Legend {...legendProps}>{legend}</Legend>
          <HintText id={hintID} {...hintProps}>
            {hint}
          </HintText>
          <ErrorMessage id={errorID} {...errorProps}>
            {errorMessage}
          </ErrorMessage>
          {input}
        </Fieldset>
      ) : (
        <>
          <Label id={labelID} htmlFor={elementID} {...labelProps}>
            {label}
          </Label>
          <HintText id={hintID} {...hintProps}>
            {hint}
          </HintText>
          <ErrorMessage id={errorID} {...errorProps}>
            {errorMessage}
          </ErrorMessage>
          {(inputType === 'input' || inputType === 'select') &&
          !!(beforeInput || afterInput || Array.isArray(children) || inputWrapperProps) ? (
            <div className="nhsuk-input-wrapper" {...inputWrapperProps}>
              {input}
            </div>
          ) : (
            input
          )}
        </>
      )}
    </div>
  )
}
