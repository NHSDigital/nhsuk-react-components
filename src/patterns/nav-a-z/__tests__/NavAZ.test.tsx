import { render, screen, within } from '@testing-library/react'

import { NavAZ } from '..'

describe('NavAZ', () => {
  it('matches snapshot', () => {
    const { container } = render(<NavAZ />)

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with individual letters', () => {
    const { container } = render(<NavAZ letters={['A', 'B']} />)

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with full alphabet', () => {
    const { container } = render(<NavAZ fullAlphabet />)

    expect(container).toMatchSnapshot()
  })

  it('renders full alphabet with letters removed', () => {
    render(<NavAZ fullAlphabet removedLetters={['A', 'B']} />)

    expect(screen.queryByText('A')).not.toBeInTheDocument()
    expect(screen.queryByText('B')).not.toBeInTheDocument()
    expect(screen.getByText('C')).toBeInTheDocument()
  })

  it('renders full alphabet with letters disabled', () => {
    render(<NavAZ fullAlphabet disabledLetters={['A', 'B']} />)

    expect(screen.getByText('A')).toHaveClass('nhsuk-u-secondary-text-colour')
    expect(screen.getByText('B')).toHaveClass('nhsuk-u-secondary-text-colour')
    expect(screen.getByText('C')).not.toHaveClass('nhsuk-u-secondary-text-colour')
  })

  it('renders children', () => {
    const { container } = render(
      <NavAZ>
        <p id="child">Child</p>
      </NavAZ>
    )

    const otherEl = screen.getByText('Child')
    const listEl = screen.queryByRole('list')

    expect(container).toContainElement(otherEl)
    expect(otherEl).toHaveAttribute('id', 'child')
    expect(listEl).not.toBeInTheDocument()
  })

  it('renders children including list items', () => {
    const { container } = render(
      <NavAZ>
        <p>Child</p>
        <NavAZ.LinkItem href="#A">A</NavAZ.LinkItem>
        <NavAZ.DisabledItem>B</NavAZ.DisabledItem>
      </NavAZ>
    )

    const otherEl = screen.getByText('Child')
    const listEl = screen.getByRole('list')
    const listItemEls = within(listEl).getAllByRole('listitem')

    expect(container).toContainElement(otherEl)
    expect(container).toContainElement(listEl)

    expect(listEl).not.toContainElement(otherEl)
    expect(listItemEls).toHaveLength(2)
    expect(listItemEls[0]).toHaveTextContent(/^A$/)
    expect(listItemEls[1]).toHaveTextContent(/^B$/)
  })

  it('renders individual letters', () => {
    render(<NavAZ letters={['A', 'B']} />)

    const listEl = screen.getByRole('list')
    const listItemEls = within(listEl).getAllByRole('listitem')

    expect(listEl).toHaveProperty('tagName', 'OL')
    expect(listEl).toHaveClass('nhsuk-list')

    expect(listItemEls).toHaveLength(2)
    expect(listItemEls[0]).toHaveTextContent(/^A$/)
    expect(listItemEls[1]).toHaveTextContent(/^B$/)
  })

  it('renders individual letters with other children', () => {
    const { container } = render(
      <NavAZ letters={['A', 'B']}>
        <p>Child</p>
      </NavAZ>
    )

    const otherEl = screen.getByText('Child')
    const listEl = screen.getByRole('list')
    const listItemEls = within(listEl).getAllByRole('listitem')

    expect(container).toContainElement(otherEl)
    expect(container).toContainElement(listEl)

    expect(listEl).not.toContainElement(otherEl)
    expect(listItemEls).toHaveLength(2)
  })
})
