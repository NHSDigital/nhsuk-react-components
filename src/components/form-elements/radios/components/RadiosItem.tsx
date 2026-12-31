'use client'

import classNames from 'classnames'
import {
  type ChangeEvent,
  type ComponentPropsWithRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
  forwardRef,
  useContext,
  useEffect,
  useState
} from 'react'

import { HintText } from '#components/form-elements/hint-text/index.js'
import { Label } from '#components/form-elements/label/index.js'
import { type ComponentPropsWithDataAttributes, type FormElementProps } from '#util/types/index.js'

import { type IRadiosContext, RadiosContext } from '../RadiosContext.js'

export interface RadiosItemElementProps extends ComponentPropsWithoutRef<'input'> {
  conditional?: ReactNode
  forceShowConditional?: boolean
  conditionalProps?: ComponentPropsWithRef<'div'>
}

export type RadiosItemProps = RadiosItemElementProps &
  Omit<FormElementProps, 'fieldsetProps' | 'label' | 'legend' | 'legendProps'>

export const RadiosItem = forwardRef<HTMLInputElement, RadiosItemProps>((props, forwardedRef) => {
  const {
    className,
    children,
    id,
    hint,
    hintProps,
    labelProps,
    conditional,
    conditionalProps,
    forceShowConditional,
    value,
    checked,
    defaultChecked,
    disabled,
    onChange,
    'aria-describedby': ariaDescribedBy,
    ...rest
  } = props

  const {
    name,
    getRadioId,
    leaseReference,
    unleaseReference,
    handleChange: ctxHandleChange
  } = useContext<IRadiosContext>(RadiosContext)

  const [radioReference] = useState<string>(() => leaseReference())

  const { className: labelClassName, ...labelRest } = labelProps ?? {}
  const { className: hintClassName, ...hintRest } = hintProps ?? {}
  const { className: conditionalClassName, ...conditionalRest } = conditionalProps ?? {}

  const isChecked =
    // 1. Radio is checked via props
    !!(checked || defaultChecked) ||
    // 2. Radio should be checked (to show conditional)
    forceShowConditional

  const inputID = id || getRadioId(radioReference)
  const labelID = labelProps?.id || `${inputID}--label`
  const hintID = hintProps?.id || `${inputID}--hint`
  const conditionalID = conditionalProps?.id || `${inputID}--conditional`

  // Build list of IDs for aria-describedby
  const ariaDescribedByIds = ariaDescribedBy ? ariaDescribedBy.trim().split(/\s+/) : []

  // Add optional hint ID
  if (hint && !ariaDescribedByIds.includes(hintID)) {
    ariaDescribedByIds.push(hintID)
  }

  useEffect(() => () => unleaseReference(radioReference))

  const inputProps: ComponentPropsWithDataAttributes<'input'> = rest

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e)
    }

    ctxHandleChange(e)
  }

  return (
    <>
      <div className="nhsuk-radios__item">
        <input
          className={classNames('nhsuk-radios__input', className)}
          id={inputID}
          name={name}
          type="radio"
          value={value}
          checked={checked}
          defaultChecked={defaultChecked ?? (checked === undefined ? isChecked : undefined)}
          disabled={disabled}
          data-aria-controls={conditional ? conditionalID : undefined}
          aria-describedby={ariaDescribedByIds.join(' ') || undefined}
          onChange={handleChange}
          ref={forwardedRef}
          {...inputProps}
        />
        <Label
          className={classNames('nhsuk-radios__label', labelClassName)}
          id={labelID}
          htmlFor={inputID}
          {...labelRest}
        >
          {children}
        </Label>
        <HintText
          className={classNames('nhsuk-radios__hint', hintClassName)}
          id={hintID}
          {...hintRest}
        >
          {hint}
        </HintText>
      </div>
      {conditional && (
        <div
          className={classNames(
            'nhsuk-radios__conditional',
            { 'nhsuk-radios__conditional--hidden': !isChecked },
            conditionalClassName
          )}
          id={conditionalID}
          {...conditionalRest}
        >
          {conditional}
        </div>
      )}
    </>
  )
})

RadiosItem.displayName = 'Radios.Item'
