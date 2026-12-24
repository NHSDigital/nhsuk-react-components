import { render, screen, within } from '@testing-library/react'

import { NavAZ } from '..'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

describe('NavAZ', () => {
  it('matches snapshot', () => {
    const { container } = render(<NavAZ />)

    expect(container).toMatchSnapshot('NavAZ')
  })

  it('renders fullAlphabet', () => {
    render(<NavAZ fullAlphabet />)
    const alphabetAsArr = alphabet.split('')

    alphabetAsArr.forEach((letter) => {
      const linkEl = screen.getByRole('link', { name: letter })

      expect(linkEl).toBeInTheDocument()
    })
  })

  it('renders fullAlphabet with letters removed', () => {
    render(<NavAZ fullAlphabet removedLetters={['A', 'B']} />)

    expect(screen.queryByText('A')).not.toBeInTheDocument()
    expect(screen.queryByText('B')).not.toBeInTheDocument()
    expect(screen.getByText('C')).toBeInTheDocument()
  })

  it('renders fullAlphabet with letters disabled', () => {
    render(<NavAZ fullAlphabet disabledLetters={['A', 'B']} />)

    expect(screen.getByText('A')).toHaveClass('nhsuk-u-secondary-text-colour')
    expect(screen.getByText('B')).toHaveClass('nhsuk-u-secondary-text-colour')
    expect(screen.getByText('C')).not.toHaveClass('nhsuk-u-secondary-text-colour')
  })

  it('passes through children', () => {
    render(
      <NavAZ>
        <p id="child">Child</p>
      </NavAZ>
    )

    expect(screen.getByText('Child')).toHaveAttribute('id', 'child')
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('renders letter children inside the list and other children outside', () => {
    render(
      <NavAZ letters={['X', 'Y', 'Z']}>
        <p>Child</p>
        <NavAZ.LinkItem href="#A">A</NavAZ.LinkItem>
        <NavAZ.DisabledItem>B</NavAZ.DisabledItem>
      </NavAZ>
    )

    const listEl = screen.getByRole('list')
    const listItemEls = within(listEl).getAllByRole('listitem')

    expect(listItemEls).toHaveLength(2)
    expect(listItemEls[0]).toHaveTextContent(/^A$/)
    expect(listItemEls[1]).toHaveTextContent(/^B$/)
    expect(listEl).not.toContainElement(screen.getByText('Child'))
  })

  it('renders letters from props alongside other children', () => {
    render(
      <NavAZ letters={['A', 'B']}>
        <p>Child</p>
      </NavAZ>
    )

    const listEl = screen.getByRole('list')

    expect(within(listEl).getAllByRole('listitem')).toHaveLength(2)
    expect(listEl).not.toContainElement(screen.getByText('Child'))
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
})
