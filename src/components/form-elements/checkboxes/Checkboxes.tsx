'use client'

import classNames from 'classnames'
import { type Checkboxes as CheckboxesModule } from 'nhsuk-frontend'
import {
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react'

import { FormGroup } from '#components/utils/index.js'
import { useFormGroup } from '#util/hooks/index.js'
import { generateRandomName } from '#util/tools/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'

import { CheckboxesContext, type ICheckboxesContext } from './CheckboxesContext.js'
import { CheckboxesDivider, CheckboxesItem } from './components/index.js'

export interface CheckboxesElementProps extends ComponentPropsWithoutRef<'div'> {
  idPrefix?: string
  small?: boolean
}

export type CheckboxesProps = CheckboxesElementProps &
  Omit<FormElementProps, 'label' | 'labelProps'>

const CheckboxesComponent = forwardRef<HTMLDivElement, CheckboxesProps>(
  ({ children, ...props }, forwardedRef) => {
    const { id, idPrefix = props.name, name, onChange, ...rest } = props
    const formGroup = useFormGroup({ id, name, inputType: 'checkboxes' })

    const moduleRef = useRef<HTMLDivElement>(null)
    const importRef = useRef<Promise<void>>(null)
    const [instanceError, setInstanceError] = useState<Error>()
    const [instance, setInstance] = useState<CheckboxesModule>()

    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    useImperativeHandle(forwardedRef, () => moduleRef.current!, [moduleRef])

    useEffect(() => {
      if (!moduleRef.current || importRef.current || instance) {
        return
      }

      importRef.current = import('nhsuk-frontend')
        .then(({ Checkboxes }) => setInstance(new Checkboxes(moduleRef.current)))
        .catch(setInstanceError)
    }, [moduleRef, importRef, instance])

    const contextValue = useMemo<ICheckboxesContext>(() => {
      const _boxReferences: string[] = []
      const _boxIds: Record<string, string> = {}

      let _boxCount = 0

      const getBoxId = (reference: string): string => {
        if (reference in _boxIds) {
          return _boxIds[reference]
        }

        _boxCount++
        _boxIds[reference] = `${idPrefix ?? formGroup.id}-${_boxCount}`

        return _boxIds[reference]
      }

      const leaseReference = (): string => {
        let reference: string
        do {
          reference = generateRandomName()
        } while (_boxReferences.includes(reference))

        _boxReferences.push(reference)
        return reference
      }

      const unleaseReference = (reference: string): void => {
        _boxReferences.splice(_boxReferences.indexOf(reference), 1)
      }

      const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (onChange) {
          onChange(e)
        }
      }

      return {
        name: formGroup.name,
        getBoxId,
        leaseReference,
        unleaseReference,
        handleChange
      }
    }, [formGroup.id, formGroup.name, idPrefix, onChange])

    if (instanceError) {
      throw instanceError
    }

    return (
      <FormGroup<CheckboxesProps, 'div'>
        inputType="checkboxes"
        {...rest}
        id={formGroup.id}
        name={formGroup.name}
      >
        {({ idPrefix, name, error, small, ...childProps }) => {
          const { className, id, ...childRest } = childProps

          return (
            <div
              className={classNames(
                'nhsuk-checkboxes',
                { 'nhsuk-checkboxes--small': small },
                className
              )}
              data-module="nhsuk-checkboxes"
              id={id === props.id ? id : undefined}
              ref={moduleRef}
              {...childRest}
            >
              <CheckboxesContext.Provider value={contextValue}>
                {children}
              </CheckboxesContext.Provider>
            </div>
          )
        }}
      </FormGroup>
    )
  }
)

CheckboxesComponent.displayName = 'Checkboxes'

export const Checkboxes = Object.assign(CheckboxesComponent, {
  Item: CheckboxesItem,
  Divider: CheckboxesDivider
})
