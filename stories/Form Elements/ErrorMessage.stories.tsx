import { ErrorMessage } from '#components/form-elements/error-message/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Form Elements/Error message',
  component: ErrorMessage,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the error message component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/error-message) for guidance, examples and options.'
    }
  },
  args: {
    children: 'Enter your full name'
  },
  argTypes: {
    visuallyHiddenText: {
      control: 'text',
      table: {
        defaultValue: { summary: 'Error' }
      }
    }
  }
})

export const Default = meta.story({
  name: 'Error message default'
})

export const CustomVisuallyHiddenText = meta.story({
  name: 'Error message with custom visually hidden text',
  args: { visuallyHiddenText: 'Custom' },
  argTypes: { visuallyHiddenText: { control: false } }
})

export const EmptyVisuallyHiddenText = meta.story({
  name: 'Error message with empty visually hidden text',
  args: { visuallyHiddenText: '' },
  argTypes: { visuallyHiddenText: { control: false } }
})
