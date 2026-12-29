import { render, screen, within } from '@testing-library/react'
import { type ComponentProps, createRef } from 'react'

import { Breadcrumb } from '..'

describe('Breadcrumb', () => {
  it('base element matches snapshot', () => {
    const { container } = render(<Breadcrumb />)

    expect(container).toMatchSnapshot('BaseBreadcrumbs')
  })

  it('forwards refs', () => {
    const ref = createRef<HTMLElement>()

    render(<Breadcrumb ref={ref} />)

    const breadcrumbEl = screen.getByRole('navigation', { name: 'Breadcrumb' })

    expect(ref.current).toBe(breadcrumbEl)
    expect(ref.current).toHaveClass('nhsuk-breadcrumb')
  })

  it('renders with children', () => {
    const { container } = render(
      <Breadcrumb>
        <Breadcrumb.Item href="/bc-1">Breadcrumb 1</Breadcrumb.Item>
        <Breadcrumb.Item href="/bc-2">Breadcrumb 2</Breadcrumb.Item>
      </Breadcrumb>
    )

    expect(container).toMatchSnapshot('BreadcrumbWithChildren')
  })

  it('places children in correct places', () => {
    render(
      <Breadcrumb>
        <Breadcrumb.Item href="/bc-1">Breadcrumb 1</Breadcrumb.Item>
        <Breadcrumb.Item href="/bc-2">Breadcrumb 2</Breadcrumb.Item>
        <Breadcrumb.Back href="/back">Breadcrumb 2</Breadcrumb.Back>
        <p id="otherElement">Test Element</p>
      </Breadcrumb>
    )

    const breadcrumbListEl = screen.getByRole('list')
    const breadcrumbListItemEls = within(breadcrumbListEl).getAllByRole('listitem')

    expect(breadcrumbListEl).toHaveClass('nhsuk-breadcrumb__list')
    expect(breadcrumbListItemEls).toHaveLength(2)

    breadcrumbListItemEls.forEach((listItemEl) => {
      expect(listItemEl).toHaveClass('nhsuk-breadcrumb__list-item')
    })

    const otherEl = screen.getByText('Test Element')
    const backLinkEl = screen.getByRole('link', { name: 'Back to Breadcrumb 2' })

    expect(otherEl).toHaveAttribute('id', 'otherElement')
    expect(breadcrumbListEl).not.toContainElement(otherEl)
    expect(breadcrumbListEl).not.toContainElement(backLinkEl)
    expect(backLinkEl).toHaveClass('nhsuk-back-link')
    expect(backLinkEl).toHaveTextContent('Back to Breadcrumb 2')
  })

  it('passes through other children fine', () => {
    render(
      <Breadcrumb>
        <Breadcrumb.Item href="/bc-1">Breadcrumb 1</Breadcrumb.Item>
        <Breadcrumb.Item href="/bc-2">Breadcrumb 2</Breadcrumb.Item>
        <p id="otherElement">Test Element</p>
      </Breadcrumb>
    )

    const otherEl = screen.getByText('Test Element')

    expect(otherEl).toHaveAttribute('id', 'otherElement')
  })

  it.each<string | undefined>([undefined, 'Test label'])(
    'renders as expected when aria label is specified as %s',
    (ariaLabel) => {
      render(<Breadcrumb aria-label={ariaLabel}></Breadcrumb>)

      const breadcrumbEl = screen.getByRole('navigation')

      expect(breadcrumbEl).toHaveClass('nhsuk-breadcrumb')
      expect(breadcrumbEl).toHaveAttribute('aria-label', ariaLabel ?? 'Breadcrumb')
    }
  )

  describe('Breadcrumb back link', () => {
    it('renders as expected with visually hidden text', () => {
      render(
        <Breadcrumb>
          <Breadcrumb.Back href="/back">Breadcrumb 2</Breadcrumb.Back>
        </Breadcrumb>
      )

      const backLinkEl = screen.getByRole('link', { name: 'Back to Breadcrumb 2' })
      const visuallyHiddenEl = within(backLinkEl).getByText('Back to')

      expect(backLinkEl).toHaveClass('nhsuk-back-link')
      expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
      expect(visuallyHiddenEl).toHaveTextContent('Back to')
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
        <Breadcrumb>
          <Breadcrumb.Back href="/back" asElement={CustomLink}>
            Breadcrumb 2
          </Breadcrumb.Back>
        </Breadcrumb>
      )

      const backLinkEl = screen.getByRole('link', { name: 'Back to Breadcrumb 2' })

      expect(backLinkEl).toHaveAttribute('data-custom-link', 'true')
    })

    it('forwards refs', () => {
      const ref = createRef<HTMLAnchorElement>()

      render(
        <Breadcrumb>
          <Breadcrumb.Back href="/back" ref={ref}>
            Breadcrumb 2
          </Breadcrumb.Back>
        </Breadcrumb>
      )

      const backLinkEl = screen.getByRole('link', { name: 'Back to Breadcrumb 2' })

      expect(ref.current).toBe(backLinkEl)
      expect(ref.current).toHaveClass('nhsuk-back-link')
    })
  })
})
