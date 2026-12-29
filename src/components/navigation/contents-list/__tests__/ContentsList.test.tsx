import { render, screen } from '@testing-library/react'
import { type ComponentProps, createRef } from 'react'

import { ContentsList } from '..'

describe('ContentsList', () => {
  it('matches snapshot', () => {
    const { container } = render(<ContentsList />)

    expect(container).toMatchSnapshot('ContentsList')
  })

  it('forwards refs', () => {
    const ref = createRef<HTMLElement>()

    render(<ContentsList ref={ref} />)

    const contentsListEl = screen.getByRole('navigation', { name: 'Pages in this guide' })

    expect(ref.current).toBe(contentsListEl)
    expect(ref.current).toHaveClass('nhsuk-contents-list')
  })

  it('renders default visually hidden text', () => {
    render(<ContentsList />)

    const visuallyHiddenEl = screen.getByRole('heading', { level: 2, name: 'Contents' })

    expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
    expect(visuallyHiddenEl).toHaveTextContent('Contents')
  })

  it('renders custom visually hidden text', () => {
    render(<ContentsList visuallyHiddenText="Custom" />)

    const visuallyHiddenEl = screen.getByRole('heading', { level: 2, name: 'Custom' })

    expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
    expect(visuallyHiddenEl).toHaveTextContent('Custom')
  })

  it('renders custom visually hidden HTML', () => {
    render(
      <ContentsList
        visuallyHiddenText={
          <>
            Custom <em>with HTML</em>
          </>
        }
      />
    )

    const visuallyHiddenEl = screen.getByRole('heading', { level: 2, name: 'Custom with HTML' })

    expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
    expect(visuallyHiddenEl).toHaveTextContent('Custom with HTML')
    expect(visuallyHiddenEl).toContainHTML('Custom <em>with HTML</em>')
  })

  describe('ContentsList.Item', () => {
    it('matches snapshot', () => {
      const { container } = render(<ContentsList.Item>Content</ContentsList.Item>)

      expect(container).toMatchSnapshot('ContentsList.Item')
    })

    it('forwards refs', () => {
      const ref = createRef<HTMLAnchorElement>()

      render(<ContentsList.Item ref={ref}>Content</ContentsList.Item>)

      const contentsListItemEl = screen.getByText('Content')

      expect(ref.current).toBe(contentsListItemEl)
      expect(ref.current).toHaveClass('nhsuk-contents-list__link')
    })

    it('renders as span when current', () => {
      render(<ContentsList.Item current>Content</ContentsList.Item>)

      const contentsListItemEl = screen.getByText('Content')

      expect(contentsListItemEl).toHaveProperty('tagName', 'SPAN')
      expect(contentsListItemEl).toHaveClass('nhsuk-contents-list__current')
    })

    it('renders as link by default', () => {
      render(<ContentsList.Item>Content</ContentsList.Item>)

      const contentsListItemEl = screen.getByText('Content')

      expect(contentsListItemEl).toHaveProperty('tagName', 'A')
      expect(contentsListItemEl).toHaveClass('nhsuk-contents-list__link')
    })

    it('renders as custom element', () => {
      function CustomLink({ children, href, ...rest }: ComponentProps<'a'>) {
        return (
          <a href={href} {...rest} data-custom-link="true">
            {children}
          </a>
        )
      }

      render(<ContentsList.Item asElement={CustomLink}>Content</ContentsList.Item>)

      const contentsListItemEl = screen.getByText('Content')

      expect(contentsListItemEl).toHaveProperty('tagName', 'A')
      expect(contentsListItemEl).toHaveAttribute('data-custom-link', 'true')
    })
  })
})
