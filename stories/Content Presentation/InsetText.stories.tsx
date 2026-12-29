import { InsetText } from '#components/content-presentation/inset-text/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Content Presentation/Inset text',
  component: InsetText,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the inset text component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/inset-text) for guidance, examples and options.'
    }
  },
  render: (args) => (
    <InsetText {...args}>
      <p>
        You can report any suspected side effect to the{' '}
        <a href="https://yellowcard.mhra.gov.uk/" title="External website">
          UK safety scheme
        </a>
        .
      </p>
    </InsetText>
  )
})

export const Default = meta.story()
