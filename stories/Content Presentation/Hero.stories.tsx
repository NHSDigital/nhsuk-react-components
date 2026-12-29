import { Hero } from '#components/content-presentation/hero/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Content Presentation/Hero',
  component: Hero,
  parameters: {
    docs: {
      subtitle:
        'The hero component was used by the NHS website and is not currently documented by the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system).'
    },
    layout: 'fullscreen',
    width: false
  }
})

export const Default = meta.story({
  name: 'Hero default',
  render: (args) => (
    <Hero {...args}>
      <Hero.Heading>We&apos;re here for you.</Hero.Heading>
      <Hero.Text>Helping you take control of your health and wellbeing.</Hero.Text>
    </Hero>
  )
})

export const WithImage = meta.story({
  name: 'Hero with image',
  args: {
    imageSrc: 'https://assets.nhs.uk/prod/images/S_0818_homepage_hero_1_F0147446.width-1000.jpg'
  }
})

export const WithImageContent = meta.story({
  name: 'Hero with image, content',
  args: {
    imageSrc: 'https://assets.nhs.uk/prod/images/S_0818_homepage_hero_1_F0147446.width-1000.jpg'
  },
  render: Default.input.render
})
