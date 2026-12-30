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

import { CheckboxesContext, type ICheckboxesContext } from '../CheckboxesContext.js'

export interface CheckboxesItemElementProps extends ComponentPropsWithoutRef<'input'> {
  conditional?: ReactNode
  forceShowConditional?: boolean
  conditionalProps?: ComponentPropsWithRef<'div'>
  exclusive?: true
  exclusiveGroup?: string
}

export type CheckboxesItemProps = CheckboxesItemElementProps &
  Omit<FormElementProps, 'fieldsetProps' | 'label' | 'legend' | 'legendProps'>

export const CheckboxesItem = forwardRef<HTMLInputElement, CheckboxesItemProps>(
  (props, forwardedRef) => {
    const {
      className,
      children,
      id,
      hint,
      hintProps,
      'aria-describedby': ariaDescribedBy,
      labelProps,
      conditional,
      conditionalProps,
      forceShowConditional,
      checked,
      defaultChecked,
      exclusive,
      exclusiveGroup,
      onChange,
      ...rest
    } = props

    const {
      name,
      getBoxId,
      leaseReference,
      unleaseReference,
      handleChange: ctxHandleChange
    } = useContext<ICheckboxesContext>(CheckboxesContext)

    const [checkboxReference] = useState<string>(() => leaseReference())
    const inputID = id || getBoxId(checkboxReference)

    const isChecked =
      // 1. Checkbox is checked via props
      !!(checked || defaultChecked) ||
      // 2. Checkbox should be checked (to show conditional)
      forceShowConditional

    const { className: labelClassName, ...restLabelProps } = labelProps ?? {}
    const {
      className: hintClassName,
      id: hintID = `${inputID}--hint`,
      ...restHintProps
    } = hintProps ?? {}
    const { className: conditionalClassName, ...restConditionalProps } = conditionalProps ?? {}

    useEffect(() => () => unleaseReference(checkboxReference))

    const inputProps: ComponentPropsWithDataAttributes<'input'> = rest

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e)
      }

      ctxHandleChange(e)
    }

    return (
      <>
        <div className="nhsuk-checkboxes__item">
          <input
            className={classNames('nhsuk-checkboxes__input', className)}
            id={inputID}
            name={name}
            type="checkbox"
            checked={checked}
            defaultChecked={defaultChecked ?? (checked === undefined ? isChecked : undefined)}
            data-checkbox-exclusive={exclusive}
            data-checkbox-exclusive-group={exclusiveGroup}
            data-aria-controls={conditional ? `${inputID}--conditional` : undefined}
            aria-describedby={
              ariaDescribedBy?.split(/\s+/).includes(hintID)
                ? ariaDescribedBy
                : [ariaDescribedBy, hint && hintID].filter(Boolean).join(' ') || undefined
            }
            onChange={handleChange}
            ref={forwardedRef}
            {...inputProps}
          />
          <Label
            className={classNames('nhsuk-checkboxes__label', labelClassName)}
            id={`${inputID}--label`}
            htmlFor={inputID}
            {...restLabelProps}
          >
            {children}
          </Label>
          <HintText
            className={classNames('nhsuk-checkboxes__hint', hintClassName)}
            id={hintID}
            {...restHintProps}
          >
            {hint}
          </HintText>
        </div>
        {conditional && (
          <div
            className={classNames(
              'nhsuk-checkboxes__conditional',
              { 'nhsuk-checkboxes__conditional--hidden': !isChecked },
              conditionalClassName
            )}
            id={`${inputID}--conditional`}
            {...restConditionalProps}
          >
            {conditional}
          </div>
        )}
      </>
    )
  }
)

CheckboxesItem.displayName = 'Checkboxes.Item'
