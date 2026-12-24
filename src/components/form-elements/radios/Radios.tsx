'use client'

import classNames from 'classnames'
import { type Radios as RadiosModule } from 'nhsuk-frontend'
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

import { type IRadiosContext, RadiosContext } from './RadiosContext.js'
import { RadiosDivider, RadiosItem } from './components/index.js'

export interface RadiosElementProps extends ComponentPropsWithoutRef<'div'> {
  idPrefix?: string
  inline?: boolean
  small?: boolean
}

export type RadiosProps = RadiosElementProps & Omit<FormElementProps, 'label' | 'labelProps'>

interface RadiosProviderProps extends Pick<RadiosProps, 'onChange'> {
  children?: ReactNode
  idPrefix: string
  name: string
}

const createRadiosContext = ({
  idPrefix,
  name,
  onChange
}: Omit<RadiosProviderProps, 'children'>): IRadiosContext => {
  const _radioReferences: string[] = []
  let _radioCount = 0
  const _radioIds: Record<string, string> = {}

  const getRadioId = (reference: string): string => {
    if (reference in _radioIds) {
      return _radioIds[reference]
    }

    _radioCount += 1
    _radioIds[reference] = `${idPrefix}-${_radioCount}`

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
    name,
    getRadioId,
    leaseReference: leaseReference,
    unleaseReference: unleaseReference,
    handleChange
  }
}

const RadiosProvider: FC<RadiosProviderProps> = ({ children, idPrefix, name, onChange }) => {
  const contextValue = useMemo(
    () => createRadiosContext({ idPrefix, name, onChange }),
    [idPrefix, name, onChange]
  )

  return <RadiosContext.Provider value={contextValue}>{children}</RadiosContext.Provider>
}

const RadiosComponent = forwardRef<HTMLDivElement, RadiosProps>((props, forwardedRef) => {
  const { children, idPrefix: idPrefixProp = props.name, onChange, ...rest } = props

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

  if (instanceError) {
    throw instanceError
  }

  return (
    <FormGroup<RadiosProps, 'div'> inputType="radios" {...rest}>
      {({ className, inline, small, name, id, idPrefix, error, ...restRenderProps }) => {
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
            id={id === rest.id ? id : undefined}
            ref={moduleRef}
            {...restRenderProps}
          >
            <RadiosProvider idPrefix={idPrefixProp ?? id} name={name} onChange={onChange}>
              {children}
            </RadiosProvider>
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
