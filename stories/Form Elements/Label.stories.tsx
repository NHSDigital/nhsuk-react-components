import { Label } from '#components/form-elements/label/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Form Elements/Label',
  component: Label,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the label component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/label) for guidance, examples and options.'
    }
  },
  args: {
    children: 'National Insurance Number',
    size: undefined,
    isPageHeading: true
  },
  argTypes: {
    size: { control: 'select', options: [undefined, 's', 'm', 'l', 'xl'] }
  }
})

export const Default = meta.story({
  name: 'Label default',
  args: {
    size: 'l'
  }
})

export const WithCustomSizeS = meta.story({
  name: 'Label with size S text',
  args: {
    size: 's'
  }
})

export const WithCustomSizeM = meta.story({
  name: 'Label with size M text',
  args: {
    size: 'm'
  }
})

export const WithCustomSizeL = meta.story({
  name: 'Label with size L text',
  args: {
    size: 'l'
  }
})

export const WithCustomSizeXL = meta.story({
  name: 'Label with size XL text',
  args: {
    size: 'xl'
  }
})
