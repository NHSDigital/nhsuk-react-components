'use client'

import classNames from 'classnames'
import { type ChangeEvent, forwardRef, useContext } from 'react'

import {
  TextInput,
  type TextInputElementProps
} from '#components/form-elements/text-input/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'

import { DateInputContext, type IDateInputContext } from '../DateInputContext.js'

export interface IndividualDateInputElementProps extends TextInputElementProps {
  error?: boolean
  inputType: 'day' | 'month' | 'year'
}

export type IndividualDateInputProps = IndividualDateInputElementProps &
  Omit<
    FormElementProps,
    'error' | 'errorProps' | 'hint' | 'hintProps' | 'fieldsetProps' | 'legend' | 'legendProps'
  >

const labels: Record<'day' | 'month' | 'year', string> = {
  day: 'Day',
  month: 'Month',
  year: 'Year'
}

const IndividualDateInput = forwardRef<HTMLInputElement, IndividualDateInputProps>(
  ({ inputType, error, onChange, ...props }, forwardedRef) => {
    const { label, labelProps, width = inputType === 'year' ? 4 : 2, ...rest } = props
    const {
      className,
      id,
      name,
      value,
      defaultValue,
      type = 'text',
      inputMode = 'numeric',
      ...childRest
    } = rest

    const {
      id: ctxId,
      name: ctxName,
      error: ctxError,
      value: ctxValue,
      defaultValue: ctxDefaultValue,
      handleChange: ctxHandleChange
    } = useContext<IDateInputContext>(DateInputContext)

    const { className: labelClassName, ...labelRest } = labelProps ?? {}

    const inputID = id || `${ctxId}-${inputType}`
    const inputName = name || `${ctxName}-${inputType}`
    const inputValue = value ?? ctxValue?.[inputType]
    const inputDefaultValue = defaultValue ?? ctxDefaultValue?.[inputType]

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      e.persist()
      if (onChange) onChange(e)
      if (!e.isPropagationStopped()) {
        ctxHandleChange(inputType, e)
      }
    }

    return (
      <div className="nhsuk-date-input__item">
        <TextInput
          {...childRest}
          label={label || labels[inputType]}
          labelProps={{
            ...labelRest,
            className: classNames('nhsuk-date-input__label', labelClassName)
          }}
          className={classNames('nhsuk-date-input__input', className)}
          id={inputID}
          name={inputName}
          value={inputValue}
          defaultValue={inputDefaultValue}
          ref={forwardedRef}
          type={type}
          inputMode={inputMode}
          width={width}
          error={(error ?? ctxError) ? true : undefined}
          onChange={handleChange}
        />
      </div>
    )
  }
)

export const DateInputDay = forwardRef<
  HTMLInputElement,
  Omit<IndividualDateInputProps, 'inputType'>
>((props, forwardedRef) => <IndividualDateInput inputType="day" ref={forwardedRef} {...props} />)

export const DateInputMonth = forwardRef<
  HTMLInputElement,
  Omit<IndividualDateInputProps, 'inputType'>
>((props, forwardedRef) => <IndividualDateInput inputType="month" ref={forwardedRef} {...props} />)

export const DateInputYear = forwardRef<
  HTMLInputElement,
  Omit<IndividualDateInputProps, 'inputType'>
>((props, forwardedRef) => <IndividualDateInput inputType="year" ref={forwardedRef} {...props} />)

IndividualDateInput.displayName = 'DateInput.Field'
DateInputDay.displayName = 'DateInput.Day'
DateInputMonth.displayName = 'DateInput.Month'
DateInputYear.displayName = 'DateInput.Year'
