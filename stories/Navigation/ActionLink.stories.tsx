import { ActionLink } from '#components/navigation/action-link/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Navigation/Action link',
  component: ActionLink,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the action link component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/action-link) for guidance, examples and options.'
    }
  },
  render: (args) => <ActionLink {...args}>Find your nearest A&E</ActionLink>
})

export const Default = meta.story({
  name: 'Action link default',
  args: {
    href: '#'
  }
})

export const Reverse = meta.story({
  name: 'Action link reverse',
  args: {
    href: '#',
    reverse: true
  },
  globals: {
    backgrounds: { value: 'dark' }
  }
})
