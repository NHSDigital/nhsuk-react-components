import { render, screen } from '@testing-library/react'
import { type ComponentProps, createRef } from 'react'

import { ActionLink } from '..'

describe('ActionLink', () => {
  it('matches snapshot', () => {
    const { container } = render(<ActionLink href="/test">Test</ActionLink>)

    expect(container).toMatchSnapshot('ActionLink')
  })

  it('forwards refs', () => {
    const ref = createRef<HTMLAnchorElement>()

    render(
      <ActionLink href="/test" ref={ref}>
        Test
      </ActionLink>
    )

    const actionLinkEl = screen.getByRole('link', { name: 'Test' })

    expect(ref.current).toBe(actionLinkEl)
    expect(ref.current).toHaveClass('nhsuk-action-link')
  })

  it('renders as custom element', () => {
    function CustomLink({ children, href, ...rest }: ComponentProps<'a'>) {
      return (
        <a href={href} {...rest} data-custom-link="true">
          {children}
        </a>
      )
    }

    render(
      <ActionLink href="/test" asElement={CustomLink}>
        Test
      </ActionLink>
    )

    const actionLinkEl = screen.getByRole('link', { name: 'Test' })

    expect(actionLinkEl).toHaveAttribute('data-custom-link', 'true')
  })
})
