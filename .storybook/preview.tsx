import addonDocs, { type DocsTypes } from '@storybook/addon-docs'
import {
  Description,
  Markdown,
  Stories,
  Subtitle,
  Title,
  useOf
} from '@storybook/addon-docs/blocks'
import { definePreview } from '@storybook/react-vite'

import { Col, type ColProps, Container, Row } from '#components/layout/index.js'

export default definePreview({
  decorators: (Story, { parameters }) => {
    const { width } = parameters as {
      width?: ColProps['width'] | false
    }

    return width === false ? (
      <Story />
    ) : (
      <Container>
        <main className="nhsuk-main-wrapper" id="maincontent">
          <Row>
            <Col width={width ?? 'two-thirds'}>
              <Story />
            </Col>
          </Row>
        </main>
      </Container>
    )
  },
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    backgrounds: {
      options: {
        dark: { name: 'Dark', value: '#005eb8' },
        light: { name: 'Light', value: '#f0f4f5' },
        white: { name: 'White', value: '#fff' },
        grey: { name: 'Grey', value: '#d8dde0' }
      }
    },
    docs: {
      codePanel: true,
      page: function DocsPage() {
        const { preparedMeta } = useOf('meta', ['meta'])
        const { docs }: DocsTypes['parameters'] = preparedMeta.parameters

        return (
          <>
            <Title />
            <Subtitle>{docs?.subtitle ? <Markdown>{docs.subtitle}</Markdown> : null}</Subtitle>
            <Description />
            <Stories />
          </>
        )
      }
    },
    width: 'two-thirds',
    layout: 'fullscreen',
    initialGlobals: {
      backgrounds: { value: 'light' }
    },
    viewport: {
      options: {
        watch: {
          name: 'Watch',
          styles: {
            width: '224px',
            height: '184px'
          },
          type: 'other'
        },
        mobile: {
          name: 'Mobile',
          styles: {
            width: '320px',
            height: '568px'
          },
          type: 'mobile'
        },
        tablet: {
          name: 'Tablet',
          styles: {
            width: '641px',
            height: '768px'
          },
          type: 'tablet'
        },
        desktop: {
          name: 'Desktop',
          styles: {
            width: '769px',
            height: '1024px'
          },
          type: 'desktop'
        },
        desktopL: {
          name: 'Large desktop',
          styles: {
            width: '990px',
            height: '1024px'
          },
          type: 'desktop'
        },
        desktopXL: {
          name: 'Extra large desktop',
          styles: {
            width: '1281px',
            height: '1024px'
          },
          type: 'desktop'
        }
      }
    }
  },
  tags: ['autodocs'],
  addons: [addonDocs()]
})
