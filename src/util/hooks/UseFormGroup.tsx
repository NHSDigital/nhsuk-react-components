'use client'

import { useState } from 'react'

import { generateRandomID } from '#util/tools/RandomID.js'
import { type FormElementProps, type FormElementType } from '#util/types/FormTypes.js'

export const useFormGroup = ({
  id,
  name,
  inputType = 'input'
}: Pick<FormElementProps, 'id' | 'name'> & { inputType?: FormElementType }) => {
  const [generatedID] = useState<string>(() => generateRandomID(inputType))

  // Use `name` prop when `id` is missing, otherwise server-side rendered (SSR)
  // components will use different generated IDs after client-side hydration
  // https://react.dev/link/hydration-mismatch
  const elementID = name && !id ? `${name}-${inputType}` : (id ?? generatedID)

  return {
    id: elementID,
    name: name ?? elementID
  }
}
