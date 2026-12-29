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
      expect(screen.getByRole('link', { name: letter })).toBeTruthy()
    })
  })

  it('renders fullAlphabet with letters removed', () => {
    render(<NavAZ fullAlphabet removedLetters={['A', 'B']} />)

    expect(screen.queryByText('A')).toBeNull()
    expect(screen.queryByText('B')).toBeNull()
    expect(screen.getByText('C')).toBeTruthy()
  })

  it('renders fullAlphabet with letters disabled', () => {
    render(<NavAZ fullAlphabet disabledLetters={['A', 'B']} />)

    expect(screen.queryByText('A')?.classList).toContain('nhsuk-u-secondary-text-colour')
    expect(screen.queryByText('B')?.classList).toContain('nhsuk-u-secondary-text-colour')
    expect(screen.getByText('C').classList).not.toContain('nhsuk-u-secondary-text-colour')
  })

  it('passes through children', () => {
    render(
      <NavAZ>
        <p id="child">Child</p>
      </NavAZ>
    )

    expect(screen.getByText('Child')).toHaveAttribute('id', 'child')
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
