'use client'

import classNames from 'classnames'
import {
  type CharacterCount as CharacterCountModule,
  type CharacterCountTranslations
} from 'nhsuk-frontend'
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

import { Textarea, type TextareaElementProps } from '#components/form-elements/textarea/index.js'
import { useFormGroup } from '#util/hooks/index.js'
import { type FormElementProps } from '#util/types/FormTypes.js'

export interface CharacterCountElementProps extends TextareaElementProps {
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
    const { id, name, className, 'aria-describedby': ariaDescribedBy, ...childRest } = rest

    const formGroup = useFormGroup({ id, name, inputType: 'textarea' })
    const infoID = `${formGroup.id}-info`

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
      <Textarea
        {...childRest}
        formGroupProps={{
          ...formGroupProps,
          'className': classNames('nhsuk-character-count', formGroupProps?.className),
          'data-module': 'nhsuk-character-count',
          'data-maxlength': maxLength?.toString(),
          'data-maxwords': maxWords?.toString(),
          'data-threshold': threshold?.toString(),
          'ref': moduleRef
        }}
        className={classNames('nhsuk-js-character-count', className)}
        id={formGroup.id}
        name={formGroup.name}
        aria-describedby={ariaDescribedBy ? `${infoID} ${ariaDescribedBy}` : infoID}
        ref={forwardedRef}
      >
        <div className="nhsuk-hint nhsuk-character-count__message" id={infoID}>
          {maxWords
            ? `You can enter up to ${maxWords} words`
            : `You can enter up to ${maxLength} characters`}
        </div>
      </Textarea>
    )
  }
)

CharacterCount.displayName = 'CharacterCount'
