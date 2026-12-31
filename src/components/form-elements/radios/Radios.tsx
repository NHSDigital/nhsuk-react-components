'use client'

import classNames from 'classnames'
import { type Radios as RadiosModule } from 'nhsuk-frontend'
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

import { type IRadiosContext, RadiosContext } from './RadiosContext.js'
import { RadiosDivider, RadiosItem } from './components/index.js'

export interface RadiosElementProps extends ComponentPropsWithoutRef<'div'> {
  idPrefix?: string
  inline?: boolean
  small?: boolean
}

export type RadiosProps = RadiosElementProps & Omit<FormElementProps, 'label' | 'labelProps'>

const RadiosComponent = forwardRef<HTMLDivElement, RadiosProps>((props, forwardedRef) => {
  const { children, id, idPrefix = props.name, name, onChange, ...rest } = props
  const formGroup = useFormGroup({ id, name, inputType: 'radios' })

  const moduleRef = useRef<HTMLDivElement>(null)
  const importRef = useRef<Promise<void>>(null)
  const [instanceError, setInstanceError] = useState<Error>()
  const [instance, setInstance] = useState<RadiosModule>()

  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  useImperativeHandle(forwardedRef, () => moduleRef.current!, [moduleRef])

  useEffect(() => {
    if (!moduleRef.current || importRef.current || instance) {
      return
    }

    importRef.current = import('nhsuk-frontend')
      .then(({ Radios }) => setInstance(new Radios(moduleRef.current)))
      .catch(setInstanceError)
  }, [moduleRef, importRef, instance])

  const contextValue = useMemo<IRadiosContext>(() => {
    const _radioReferences: string[] = []
    const _radioIds: Record<string, string> = {}

    let _radioCount = 0

    const getRadioId = (reference: string): string => {
      if (reference in _radioIds) {
        return _radioIds[reference]
      }

      _radioCount += 1
      _radioIds[reference] = `${idPrefix ?? formGroup.id}-${_radioCount}`

      return _radioIds[reference]
    }

    const leaseReference = (): string => {
      let reference: string
      do {
        reference = generateRandomName()
      } while (_radioReferences.includes(reference))

      _radioReferences.push(reference)
      return reference
    }

    const unleaseReference = (reference: string): void => {
      _radioReferences.splice(_radioReferences.indexOf(reference), 1)
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e)
      }
    }

    return {
      name: formGroup.name,
      getRadioId,
      leaseReference: leaseReference,
      unleaseReference: unleaseReference,
      handleChange
    }
  }, [formGroup.id, formGroup.name, idPrefix, onChange])

  if (instanceError) {
    throw instanceError
  }

  return (
    <FormGroup<RadiosProps, 'div'>
      inputType="radios"
      {...rest}
      id={formGroup.id}
      name={formGroup.name}
    >
      {({ idPrefix, name, error, inline, small, ...childProps }) => {
        const { className, id, ...childRest } = childProps

        return (
          <div
            className={classNames(
              'nhsuk-radios',
              {
                'nhsuk-radios--inline': inline,
                'nhsuk-radios--small': small
              },
              className
            )}
            data-module="nhsuk-radios"
            id={id === props.id ? id : undefined}
            ref={moduleRef}
            {...childRest}
          >
            <RadiosContext.Provider value={contextValue}>{children}</RadiosContext.Provider>
          </div>
        )
      }}
    </FormGroup>
  )
})

RadiosComponent.displayName = 'Radios'

export const Radios = Object.assign(RadiosComponent, {
  Item: RadiosItem,
  Divider: RadiosDivider
})
