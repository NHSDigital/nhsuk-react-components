'use client'

import classNames from 'classnames'
import {
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type EventHandler,
  type FC,
  type ReactNode,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react'

import { FormGroup } from '#components/utils/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'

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

interface DateInputProviderProps extends IDateInputContext {
  children?: ReactNode
}

const DateInputProvider: FC<DateInputProviderProps> = ({
  children,
  id,
  name,
  error,
  value,
  defaultValue,
  handleChange
}) => {
  const contextValue = useMemo<IDateInputContext>(
    () => ({ id, name, error, value, defaultValue, handleChange }),
    [id, name, error, value, defaultValue, handleChange]
  )

  return <DateInputContext.Provider value={contextValue}>{children}</DateInputContext.Provider>
}

const DateInputComponent = forwardRef<HTMLDivElement, DateInputProps>(
  ({ children, onChange, value, defaultValue, formGroupProps, ...rest }, forwardedRef) => {
    const moduleRef = useRef<HTMLDivElement>(null)

    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    useImperativeHandle(formGroupProps?.ref, () => moduleRef.current!, [moduleRef])

    const [internalDate, setInternalDate] = useState<DateInputValue>({
      day: value?.day ?? '',
      month: value?.month ?? '',
      year: value?.year ?? ''
    })

    const handleChange = useCallback(
      (inputType: DateInputType, event: ChangeEvent<HTMLInputElement>): void => {
        event.stopPropagation()

        const newEventValue: DateInputValue = {
          ...internalDate,
          [inputType]: event.target.value
        }

        const newEvent: ChangeEvent<DateInputElement> = {
          ...event,
          // eslint-disable-next-line @typescript-eslint/no-misused-spread
          target: { ...event.target, value: newEventValue },
          // eslint-disable-next-line @typescript-eslint/no-misused-spread
          currentTarget: { ...event.currentTarget, value: newEventValue }
        }

        onChange?.(newEvent)
        setInternalDate(newEventValue)
      },
      [internalDate, onChange]
    )

    return (
      <FormGroup<Omit<DateInputProps, 'value' | 'defaultValue'>, 'div'>
        formGroupProps={{ ...formGroupProps, ref: moduleRef }}
        fieldsetProps={{ role: 'group' }}
        inputType="dateinput"
        {...rest}
      >
        {({ className, name, id, error, ...restRenderProps }) => {
          return (
            <div
              className={classNames('nhsuk-date-input', className)}
              id={id === rest.id ? id : undefined}
              ref={forwardedRef}
              {...restRenderProps}
            >
              <DateInputProvider
                id={id}
                name={name}
                error={error}
                value={value}
                defaultValue={defaultValue}
                handleChange={handleChange}
              >
                {children || (
                  <>
                    <DateInputDay />
                    <DateInputMonth />
                    <DateInputYear />
                  </>
                )}
              </DateInputProvider>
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
