import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient } from '#util/components'

import { InsetText } from '..'

describe('InsetText', () => {
  it('matches snapshot', () => {
    const { container } = render(<InsetText />)

    expect(container).toMatchSnapshot('InsetText')
  })

  it('forwards refs', async () => {
    const ref = createRef<HTMLDivElement>()

    const { modules } = await renderClient(<InsetText ref={ref} />, {
      className: 'nhsuk-inset-text'
    })

    const [insetTextEl] = modules

    expect(ref.current).toBe(insetTextEl)
    expect(ref.current).toHaveClass('nhsuk-inset-text')
  })

  it('has default visually hidden text', () => {
    render(<InsetText />)

    const hiddenTextEl = screen.getByText('Information:')

    expect(hiddenTextEl).toHaveClass('nhsuk-u-visually-hidden')
  })

  it('renders children', () => {
    const { container } = render(<InsetText>Child</InsetText>)

    expect(container).toHaveTextContent(/^Information: Child$/)
  })
})
