import { BackLink } from '#components/navigation/back-link/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Navigation/Back link',
  component: BackLink,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the back link component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/back-link) for guidance, examples and options.'
    }
  },
  render: (args) => <BackLink {...args} />
})

export const Default = meta.story({
  name: 'Back link default',
  args: {
    href: '#'
  }
})

export const WithVisuallyHiddenText = meta.story({
  name: 'Back link with visually hidden text',
  args: {
    href: '#',
    visuallyHiddenText: 'Back to',
    children: 'Search results'
  }
})

export const Button = meta.story({
  name: 'Back link as a button',
  args: {
    asElement: 'button'
  }
})

export const Reverse = meta.story({
  name: 'Back link reverse',
  args: {
    href: '#',
    reverse: true
  },
  globals: {
    backgrounds: { value: 'dark' }
  }
})
