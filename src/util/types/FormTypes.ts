import {
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactElement,
  type ReactNode
} from 'react'

import { type ErrorMessageProps } from '#components/form-elements/error-message/index.js'
import { type FieldsetProps } from '#components/form-elements/fieldset/index.js'
import { type HintTextProps } from '#components/form-elements/hint-text/index.js'
import { type LabelProps } from '#components/form-elements/label/index.js'
import { type LegendProps } from '#components/form-elements/legend/index.js'
import { type ComponentPropsWithDataAttributes } from '#util/types/NHSUKTypes.js'

export interface FormElementProps {
  'fieldsetProps'?: FieldsetProps
  'legend'?: string | ReactElement
  'legendProps'?: LegendProps
  'label'?: string | ReactElement
  'labelProps'?: LabelProps
  'error'?: string | ReactElement | true
  'errorProps'?: ErrorMessageProps
  'hint'?: string | ReactElement
  'hintProps'?: HintTextProps
  'formGroupProps'?: ComponentPropsWithDataAttributes<'div'> & {
    beforeInput?: ReactNode | undefined
    afterInput?: ReactNode | undefined
  }
  'inputWrapperProps'?: ComponentPropsWithDataAttributes<'div'>
  'id'?: string
  'name'?: string
  'aria-describedby'?: string
}

export type FormElementRenderProps<
  P extends ComponentPropsWithoutRef<T>,
  T extends ElementType
> = Omit<P, 'children'> & {
  'id': string
  'name': string
  'error': string | ReactElement | true | undefined
  'aria-describedby': string | undefined
}

export type FormElementType =
  'input' | 'radios' | 'select' | 'checkboxes' | 'dateinput' | 'textarea'
