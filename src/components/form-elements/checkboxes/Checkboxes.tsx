'use client'

import classNames from 'classnames'
import { type Checkboxes as CheckboxesModule } from 'nhsuk-frontend'
import {
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type FC,
  type ReactNode,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react'

import { FormGroup } from '#components/utils/index.js'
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

interface CheckboxesProviderProps extends Pick<CheckboxesProps, 'onChange'> {
  children?: ReactNode
  idPrefix: string
  name: string
}

const createCheckboxesContext = ({
  idPrefix,
  name,
  onChange
}: Omit<CheckboxesProviderProps, 'children'>): ICheckboxesContext => {
  const _boxReferences: string[] = []
  let _boxCount = 0
  const _boxIds: Record<string, string> = {}

  const getBoxId = (reference: string): string => {
    if (reference in _boxIds) {
      return _boxIds[reference]
    }
    _boxCount++
    _boxIds[reference] = `${idPrefix}-${_boxCount}`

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
    name,
    getBoxId,
    leaseReference,
    unleaseReference,
    handleChange
  }
}

const CheckboxesProvider: FC<CheckboxesProviderProps> = ({
  children,
  idPrefix,
  name,
  onChange
}) => {
  const contextValue = useMemo(
    () => createCheckboxesContext({ idPrefix, name, onChange }),
    [idPrefix, name, onChange]
  )

  return <CheckboxesContext.Provider value={contextValue}>{children}</CheckboxesContext.Provider>
}

const CheckboxesComponent = forwardRef<HTMLDivElement, CheckboxesProps>((props, forwardedRef) => {
  const { children, idPrefix: idPrefixProp = props.name, onChange, ...rest } = props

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

  if (instanceError) {
    throw instanceError
  }

  return (
    <FormGroup<CheckboxesProps, 'div'> inputType="checkboxes" {...rest}>
      {({ className, small, name, id, idPrefix, error, ...restRenderProps }) => {
        return (
          <div
            className={classNames(
              'nhsuk-checkboxes',
              { 'nhsuk-checkboxes--small': small },
              className
            )}
            data-module="nhsuk-checkboxes"
            id={id === rest.id ? id : undefined}
            ref={moduleRef}
            {...restRenderProps}
          >
            <CheckboxesProvider idPrefix={idPrefixProp ?? id} name={name} onChange={onChange}>
              {children}
            </CheckboxesProvider>
          </div>
        )
      }}
    </FormGroup>
  )
})

CheckboxesComponent.displayName = 'Checkboxes'

export const Checkboxes = Object.assign(CheckboxesComponent, {
  Item: CheckboxesItem,
  Divider: CheckboxesDivider
})
