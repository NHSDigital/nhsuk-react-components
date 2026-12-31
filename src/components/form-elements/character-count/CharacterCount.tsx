'use client'

import classNames from 'classnames'
import {
  type CharacterCount as CharacterCountModule,
  type CharacterCountTranslations
} from 'nhsuk-frontend'
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react'

import { FormGroup } from '#components/utils/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'

export interface CharacterCountElementProps extends ComponentPropsWithoutRef<'textarea'> {
  maxLength?: number
  maxWords?: number
  threshold?: number
  i18n?: CharacterCountTranslations
}

export type CharacterCountProps = CharacterCountElementProps &
  Omit<FormElementProps, 'fieldsetProps' | 'legend' | 'legendProps'>

export const CharacterCount = forwardRef<HTMLTextAreaElement, CharacterCountProps>(
  ({ formGroupProps, ...props }, forwardedRef) => {
    const { maxLength, maxWords, threshold, i18n = {}, ...rest } = props

    const moduleRef = useRef<HTMLDivElement>(null)
    const importRef = useRef<Promise<void>>(null)
    const [instanceError, setInstanceError] = useState<Error>()
    const [instance, setInstance] = useState<CharacterCountModule>()

    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    useImperativeHandle(formGroupProps?.ref, () => moduleRef.current!, [moduleRef])

    useEffect(() => {
      if (!moduleRef.current || importRef.current || instance) {
        return
      }

      importRef.current = import('nhsuk-frontend')
        .then(({ CharacterCount }) => setInstance(new CharacterCount(moduleRef.current, { i18n })))
        .catch(setInstanceError)
    }, [moduleRef, importRef, instance, i18n])

    if (instanceError) {
      throw instanceError
    }

    return (
      <FormGroup<CharacterCountProps, 'textarea'>
        inputType="textarea"
        formGroupProps={{
          ...formGroupProps,
          'className': classNames('nhsuk-character-count', formGroupProps?.className),
          'data-module': 'nhsuk-character-count',
          'data-maxlength': maxLength?.toString(),
          'data-maxwords': maxWords?.toString(),
          'data-threshold': threshold?.toString(),
          'ref': moduleRef
        }}
        {...rest}
      >
        {({ error, ...childProps }) => {
          const { className, id, 'aria-describedby': ariaDescribedBy, ...childRest } = childProps

          return (
            <>
              <textarea
                className={classNames(
                  'nhsuk-textarea',
                  { 'nhsuk-textarea--error': error },
                  'nhsuk-js-character-count',
                  className
                )}
                id={id}
                aria-describedby={ariaDescribedBy ? `${id}-info ${ariaDescribedBy}` : `${id}-info`}
                ref={forwardedRef}
                {...childRest}
              />
              <div className="nhsuk-hint nhsuk-character-count__message" id={`${id}-info`}>
                {maxWords
                  ? `You can enter up to ${maxWords} words`
                  : `You can enter up to ${maxLength} characters`}
              </div>
            </>
          )
        }}
      </FormGroup>
    )
  }
)

CharacterCount.displayName = 'CharacterCount'
