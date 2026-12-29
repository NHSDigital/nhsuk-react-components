import { Breadcrumb } from '#components/navigation/breadcrumb/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Navigation/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the breadcrumb component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/breadcrumbs) for guidance, examples and options.'
    }
  },
  argTypes: {
    'aria-label': {
      control: 'text',
      table: {
        defaultValue: { summary: 'Breadcrumb' }
      }
    }
  },
  render: (args) => (
    <Breadcrumb {...args}>
      <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="#">NHS services</Breadcrumb.Item>
      <Breadcrumb.Item href="#">Hospitals</Breadcrumb.Item>
    </Breadcrumb>
  )
})

export const Default = meta.story({
  name: 'Breadcrumb default'
})

export const OverrideAriaLabel = meta.story({
  name: 'Breadcrumb with custom ARIA label',
  args: {
    'aria-label': 'custom-aria-label'
  }
})

export const OverrideBackLink = meta.story({
  name: 'Breadcrumb with custom back link text',
  render: (args) => (
    <Breadcrumb {...args}>
      <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="#">Advanced search</Breadcrumb.Item>
      <Breadcrumb.Back href="#">Search results</Breadcrumb.Back>
    </Breadcrumb>
  )
})

export const Reverse = meta.story({
  name: 'Breadcrumb reverse',
  args: {
    reverse: true
  },
  globals: {
    backgrounds: { value: 'dark' }
  }
})
