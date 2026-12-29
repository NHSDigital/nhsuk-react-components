import { render, screen } from '@testing-library/react'

import { renderClient } from '#util/components'

import { Legend, type LegendProps } from '..'

describe('Legend', () => {
  it('matches snapshot', () => {
    const { container } = render(<Legend>Text</Legend>)

    expect(container).toMatchSnapshot('Legend')
  })

  it('renders as page heading', async () => {
    const { modules } = await renderClient(<Legend isPageHeading>Text</Legend>, {
      className: 'nhsuk-fieldset__legend'
    })

    const [legendEl] = modules
    const headingEl = screen.getByRole('heading', { level: 1 })

    expect(legendEl).toHaveTextContent('Text')
    expect(legendEl).not.toHaveClass('nhsuk-fieldset__legend--xl')
    expect(legendEl).toContainElement(headingEl)
    expect(headingEl).toHaveClass('nhsuk-fieldset__heading')
    expect(headingEl).toHaveProperty('tagName', 'H1')
  })

  it.each<LegendProps['size']>(['s', 'm', 'l', 'xl'])(
    'renders as page heading with custom size %s',
    async (size) => {
      const { modules } = await renderClient(
        <Legend isPageHeading size={size}>
          Text
        </Legend>,
        { className: 'nhsuk-fieldset__legend' }
      )

      const [legendEl] = modules
      const headingEl = screen.getByRole('heading', { level: 1 })

      expect(legendEl).toHaveTextContent('Text')
      expect(legendEl).toHaveClass(`nhsuk-fieldset__legend--${size}`)
      expect(legendEl).toContainElement(headingEl)
      expect(headingEl).toHaveClass('nhsuk-fieldset__heading')
      expect(headingEl).toHaveProperty('tagName', 'H1')
    }
  )

  it.each<Required<Pick<LegendProps, 'headingLevel'>>>([
    { headingLevel: 'h1' },
    { headingLevel: 'h2' },
    { headingLevel: 'h3' },
    { headingLevel: 'h4' }
  ])('renders as page heading with with custom heading level $headingLevel', async (props) => {
    const { modules } = await renderClient(<Legend {...props}>Text</Legend>, {
      className: 'nhsuk-fieldset__legend'
    })

    const [legendEl] = modules
    const headingEl = screen.getByRole('heading')

    expect(legendEl).toHaveTextContent('Text')
    expect(legendEl).toContainElement(headingEl)
    expect(headingEl).toHaveClass('nhsuk-fieldset__heading')
    expect(headingEl).toHaveProperty('tagName', props.headingLevel.toUpperCase())
  })

  it('renders null with no children', () => {
    const { container } = render(<Legend />)

    expect(container).toBeEmptyDOMElement()
  })
})
