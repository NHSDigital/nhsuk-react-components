import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { Images } from '..'

describe('Images', () => {
  it('matches snapshot', () => {
    const { container } = render(<Images />)

    const figureEl = screen.getByRole('figure')

    expect(figureEl).toHaveClass('nhsuk-image')
    expect(container).toMatchSnapshot('Images')
  })

  it('forwards refs', () => {
    const ref = createRef<HTMLElement>()

    render(<Images ref={ref} />)

    const figureEl = screen.getByRole('figure')

    expect(ref.current).toBe(figureEl)
    expect(ref.current).toHaveClass('nhsuk-image')
  })

  it('renders caption', () => {
    render(<Images caption="Caption" />)

    const captionEl = screen.getByText('Caption')

    expect(captionEl).toHaveProperty('tagName', 'FIGCAPTION')
    expect(captionEl).toHaveClass('nhsuk-image__caption')
  })
})
