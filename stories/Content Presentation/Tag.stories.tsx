import { Tag } from '#components/content-presentation/tag/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Content Presentation/Tag',
  component: Tag,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the tag component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/tag) for guidance, examples and options.'
    }
  }
})

export const Default = meta.story({
  name: 'Tag default',
  args: {
    children: 'Active'
  }
})

export const Colours = meta.story({
  name: 'Tag colours',
  render: () => (
    <>
      <p>
        <Tag modifier="white">In progress</Tag>
      </p>
      <p>
        <Tag modifier="grey">Inactive</Tag>
      </p>
      <p>
        <Tag modifier="green">New</Tag>
      </p>
      <p>
        <Tag modifier="aqua-green">Active</Tag>
      </p>
      <p>
        <Tag modifier="blue">Pending</Tag>
      </p>
      <p>
        <Tag modifier="purple">Received</Tag>
      </p>
      <p>
        <Tag modifier="pink">Sent</Tag>
      </p>
      <p>
        <Tag modifier="red">Rejected</Tag>
      </p>
      <p>
        <Tag modifier="orange">Declined</Tag>
      </p>
      <p>
        <Tag modifier="yellow">Delayed</Tag>
      </p>
    </>
  )
})
