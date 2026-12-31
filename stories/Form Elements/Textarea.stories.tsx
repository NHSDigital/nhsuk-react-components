import { outdent } from 'outdent'

import { Textarea } from '#components/form-elements/textarea/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Form Elements/Textarea',
  component: Textarea,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the textarea component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/textarea) for guidance, examples and options.'
    }
  },
  args: {
    label: 'Can you provide more detail?',
    labelProps: { isPageHeading: true, size: 'l' },
    id: 'example',
    name: 'example',
    rows: 5
  }
})

export const Default = meta.story({
  name: 'Textarea default'
})

export const WithHint = meta.story({
  name: 'Textarea with hint',
  args: {
    hint: 'Do not include personal information, like your name, date of birth or NHS number'
  }
})

export const WithErrorOnly = meta.story({
  name: 'Textarea with error only',
  args: {
    error: true
  }
})

export const WithError = meta.story({
  name: 'Textarea with error message',
  args: {
    error: 'You must provide an explanation'
  }
})

export const WithErrorAndHint = meta.story({
  name: 'Textarea with error and hint text',
  args: {
    error: 'You must provide an explanation',
    hint: 'Do not include personal information, like your name, date of birth or NHS number'
  }
})

export const WithValue = meta.story({
  name: 'Textarea with value',
  args: {
    defaultValue: '10 South Colonnade'
  }
})

export const WithValueMultipleLines = meta.story({
  name: 'Textarea with value (multiple lines)',
  args: {
    defaultValue: outdent`
      10 South Colonnade
      Poplar
      London
      E14 4PU
    `
  }
})

export const WithAutoCompleteAttribute = meta.story({
  name: 'Textarea with autocomplete attribute',
  args: {
    autoComplete: 'street-address'
  }
})
