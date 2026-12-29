import { render, screen } from '@testing-library/react'

import { LedeText } from '..'

describe('LedeText', () => {
  it('matches snapshot', () => {
    const { container } = render(<LedeText>Text</LedeText>)

    expect(container).toMatchSnapshot()
  })

  it('renders children', () => {
    const { container } = render(<LedeText>Text</LedeText>)

    const ledeTextEl = screen.getByText('Text')

    expect(container).toHaveTextContent(/^Text$/)
    expect(ledeTextEl).toHaveClass('nhsuk-lede-text')
  })
})
