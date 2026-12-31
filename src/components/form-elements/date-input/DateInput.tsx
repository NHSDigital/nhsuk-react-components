'use client'

import classNames from 'classnames'
import {
  type ChangeEvent,
  Children,
  type ComponentPropsWithoutRef,
  type EventHandler,
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef
} from 'react'

import { useFormContext } from '#components/form-elements/form/index.js'
import { FormGroup } from '#components/utils/index.js'
import { useFormGroup } from '#util/hooks/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'
import { childIsOfComponentType } from '#util/types/TypeGuards.js'

import { DateInputContext, type IDateInputContext } from './DateInputContext.js'
import { DateInputDay, DateInputMonth, DateInputYear } from './components/index.js'

export interface DateInputValue {
  day: string
  month: string
  year: string
}

export interface DateInputChangeEvent extends Omit<
  ChangeEvent<DateInputElement>,
  'target' | 'currentTarget'
> {
  target: DateInputElement
  currentTarget: DateInputElement
}

export interface DateInputElement extends Omit<HTMLInputElement, 'value' | 'onChange'> {
  value?: Partial<DateInputValue>
  onChange?: EventHandler<DateInputChangeEvent>
}

export interface DateInputElementProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'defaultValue' | 'onChange'
> {
  value?: Partial<DateInputValue>
  defaultValue?: Partial<DateInputValue>
  onChange?: EventHandler<DateInputChangeEvent>
}

export type DateInputProps = DateInputElementProps & Omit<FormElementProps, 'label' | 'labelProps'>

export type DateInputType = 'day' | 'month' | 'year'

const DateInputComponent = forwardRef<HTMLDivElement, DateInputProps>(
  ({ children, formGroupProps, ...props }, forwardedRef) => {
    const { id, name, error, value, defaultValue, onChange, ...rest } = props

    const { disableErrorFromComponents } = useFormContext()
    const formGroup = useFormGroup({ id, name, inputType: 'dateinput' })

    const moduleRef = useRef<HTMLDivElement>(null)

    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    useImperativeHandle(formGroupProps?.ref, () => moduleRef.current!, [moduleRef])

    const valueRef = useRef<DateInputValue>({
      day: value?.day ?? '',
      month: value?.month ?? '',
      year: value?.year ?? ''
    })

    const items = Children.toArray(children)

    // Allow date input items
    const dateInputItems = items.filter(
      (child) =>
        childIsOfComponentType(child, DateInputDay) ||
        childIsOfComponentType(child, DateInputMonth) ||
        childIsOfComponentType(child, DateInputYear)
    )

    // Determine if any date input item has an error
    const anyItemHasError =
      !disableErrorFromComponents && dateInputItems.some((child) => !!child.props.error)

    const contextValue = useMemo<IDateInputContext>(() => {
      const handleChange = (inputType: DateInputType, event: ChangeEvent<HTMLInputElement>) => {
        event.stopPropagation()

        const newEventValue: DateInputValue = {
          ...valueRef.current,
          [inputType]: event.target.value
        }

        const newEvent: ChangeEvent<DateInputElement> = {
          ...event,
          // eslint-disable-next-line @typescript-eslint/no-misused-spread
          target: { ...event.target, value: newEventValue },
          // eslint-disable-next-line @typescript-eslint/no-misused-spread
          currentTarget: { ...event.currentTarget, value: newEventValue }
        }

        valueRef.current = newEventValue

        onChange?.(newEvent)
      }

      return {
        id: formGroup.id,
        name: formGroup.name,
        error,
        value,
        defaultValue,
        handleChange
      }
    }, [formGroup.id, formGroup.name, error, value, defaultValue, onChange])

    return (
      <FormGroup<Omit<DateInputProps, 'value' | 'defaultValue'>, 'div'>
        formGroupProps={{
          ...formGroupProps,
          className: classNames(
            { 'nhsuk-form-group--error': !error && anyItemHasError },
            formGroupProps?.className
          ),
          ref: moduleRef
        }}
        fieldsetProps={{ role: 'group' }}
        inputType="dateinput"
        {...rest}
        id={formGroup.id}
        name={formGroup.name}
        error={error}
      >
        {({ name, error, ...childProps }) => {
          const { className, id, ...childRest } = childProps

          return (
            <div
              className={classNames('nhsuk-date-input', className)}
              id={id === props.id ? id : undefined}
              ref={forwardedRef}
              {...childRest}
            >
              <DateInputContext.Provider value={contextValue}>
                {children || (
                  <>
                    <DateInputDay />
                    <DateInputMonth />
                    <DateInputYear />
                  </>
                )}
              </DateInputContext.Provider>
            </div>
          )
        }}
      </FormGroup>
    )
  }
)

DateInputComponent.displayName = 'DateInput'

export const DateInput = Object.assign(DateInputComponent, {
  Day: DateInputDay,
  Month: DateInputMonth,
  Year: DateInputYear
})
