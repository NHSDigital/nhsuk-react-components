import { render, screen } from '@testing-library/react'

import { renderClient } from '#util/components'

import { Label, type LabelProps } from '..'

describe('Label', () => {
  it('can be defaulted', () => {
    const { container } = render(<Label>Text</Label>)

    expect(container).toHaveTextContent(/^Text$/)
    expect(container.innerHTML).toBe('<label class="nhsuk-label">Text</label>')
  })

  it.each<LabelProps['size']>(['s', 'm', 'l', 'xl'])(
    'renders with custom size %s',
    async (size) => {
      const { modules } = await renderClient(<Label size={size}>Text</Label>, {
        className: 'nhsuk-label'
      })

      const [labelEl] = modules

      expect(labelEl).toHaveTextContent('Text')
      expect(labelEl).toHaveClass(`nhsuk-label--${size}`)
    }
  )

  it('renders as page heading', async () => {
    const { modules } = await renderClient(<Label isPageHeading>Text</Label>, {
      className: 'nhsuk-label'
    })

    const [labelEl] = modules
    const headingEl = screen.getByRole('heading', { level: 1 })

    expect(headingEl).toHaveProperty('tagName', 'H1')
    expect(headingEl).toHaveClass('nhsuk-label-wrapper')
    expect(headingEl).toContainElement(labelEl)
    expect(labelEl).toHaveTextContent('Text')
    expect(labelEl).not.toHaveClass(`nhsuk-label--xl`)
  })

  it.each<LabelProps['size']>(['s', 'm', 'l', 'xl'])(
    'renders as page heading with custom size %s',
    async (size) => {
      const { modules } = await renderClient(
        <Label isPageHeading size={size}>
          Text
        </Label>,
        { className: 'nhsuk-label' }
      )

      const [labelEl] = modules
      const headingEl = screen.getByRole('heading', { level: 1 })

      expect(headingEl).toHaveProperty('tagName', 'H1')
      expect(headingEl).toHaveClass('nhsuk-label-wrapper')
      expect(headingEl).toContainElement(labelEl)
      expect(labelEl).toHaveTextContent('Text')
      expect(labelEl).toHaveClass(`nhsuk-label--${size}`)
    }
  )

  it.each<Required<Pick<LabelProps, 'headingLevel'>>>([
    { headingLevel: 'h1' },
    { headingLevel: 'h2' },
    { headingLevel: 'h3' },
    { headingLevel: 'h4' }
  ])('renders as page heading with custom heading level $headingLevel', async (props) => {
    const { modules } = await renderClient(<Label {...props}>Text</Label>, {
      className: 'nhsuk-label'
    })

    const [labelEl] = modules
    const headingEl = screen.getByRole('heading')

    expect(headingEl).toHaveProperty('tagName', props.headingLevel.toUpperCase())
    expect(headingEl).toHaveClass('nhsuk-label-wrapper')
    expect(headingEl).toContainElement(labelEl)
    expect(labelEl).toHaveTextContent('Text')
  })

  it('renders null with no children', () => {
    const { container } = render(<Label />)

    expect(container).toBeEmptyDOMElement()
  })
})
