import { HintText } from '#components/form-elements/hint-text/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Form Elements/Hint text',
  component: HintText,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the hint text component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/hint-text) for guidance, examples and options.'
    }
  }
})

export const Default = meta.story({
  args: {
    children: 'Do not include personal information like your name, date of birth or NHS number'
  },
  render: (args) => <HintText {...args} />
})
