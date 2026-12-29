import { render, screen } from '@testing-library/react'
import { type ComponentProps, createRef } from 'react'

import { renderClient } from '#util/components'

import { SummaryList } from '..'

describe('SummaryList', () => {
  it('matches snapshot', () => {
    const { container } = render(<SummaryList />)

    expect(container).toMatchSnapshot('SummaryList')
  })

  it('matches snapshot without border', () => {
    const { container } = render(<SummaryList noBorder />)

    expect(container).toMatchSnapshot()
  })

  it('forwards refs', async () => {
    const ref = createRef<HTMLDListElement>()

    const { modules } = await renderClient(<SummaryList ref={ref} />, {
      className: 'nhsuk-summary-list'
    })

    const [summaryListEl] = modules

    expect(ref.current).toBe(summaryListEl)
    expect(ref.current).toHaveProperty('tagName', 'DL')
    expect(ref.current).toHaveClass('nhsuk-summary-list')
  })

  it('adds css classes when noBorder prop supplied', async () => {
    const { modules } = await renderClient(<SummaryList noBorder />, {
      className: 'nhsuk-summary-list'
    })

    const [summaryListEl] = modules

    expect(summaryListEl).toHaveClass('nhsuk-summary-list--no-border')
  })

  describe('SummaryList.Row', () => {
    it('matches snapshot', () => {
      const { container } = render(<SummaryList.Row>Row</SummaryList.Row>)

      expect(container).toHaveTextContent('Row')
      expect(container).toMatchSnapshot()
    })

    it('matches snapshot with key and value', () => {
      const { container } = render(
        <SummaryList.Row>
          <SummaryList.Key>Name</SummaryList.Key>
          <SummaryList.Value>Karen Francis</SummaryList.Value>
        </SummaryList.Row>
      )

      expect(container).toMatchSnapshot()
    })

    it('matches snapshot with key, value and action', () => {
      const { container } = render(
        <SummaryList.Row>
          <SummaryList.Key>Name</SummaryList.Key>
          <SummaryList.Value>Karen Francis</SummaryList.Value>
          <SummaryList.Action href="#" visuallyHiddenText="name">
            Change
          </SummaryList.Action>
        </SummaryList.Row>
      )

      expect(container).toMatchSnapshot()
    })

    it('matches snapshot with key, value and multiple actions', () => {
      const { container } = render(
        <SummaryList.Row>
          <SummaryList.Key>Name</SummaryList.Key>
          <SummaryList.Value>Karen Francis</SummaryList.Value>
          <SummaryList.Action href="#" visuallyHiddenText="name">
            Change
          </SummaryList.Action>
          <SummaryList.Action href="#" visuallyHiddenText="name">
            Delete
          </SummaryList.Action>
        </SummaryList.Row>
      )

      expect(container).toMatchSnapshot()
    })

    it('matches snapshot without border', () => {
      const { container } = render(<SummaryList.Row noBorder>Row</SummaryList.Row>)

      expect(container).toHaveTextContent('Row')
      expect(container).toMatchSnapshot()
    })
  })

  describe('SummaryList.Key', () => {
    it('matches snapshot', () => {
      const { container } = render(<SummaryList.Key>Example key</SummaryList.Key>)

      expect(container).toHaveTextContent('Example key')
      expect(container).toMatchSnapshot()
    })
  })

  describe('SummaryList.Value', () => {
    it('matches snapshot', () => {
      const { container } = render(<SummaryList.Value>Example value</SummaryList.Value>)

      expect(container).toHaveTextContent('Example value')
      expect(container).toMatchSnapshot()
    })
  })

  describe('SummaryList.Action', () => {
    it('matches snapshot', () => {
      const { container } = render(<SummaryList.Action href="#">Edit</SummaryList.Action>)

      expect(container).toHaveTextContent('Edit')
      expect(container).toMatchSnapshot()
    })

    it('matches snapshot with visually hidden text', () => {
      const { container } = render(
        <SummaryList.Action href="#" visuallyHiddenText="example key">
          Edit
        </SummaryList.Action>
      )

      expect(container).toHaveTextContent('Edit example key')
      expect(container).toMatchSnapshot()
    })

    it('renders with visually hidden HTML', () => {
      const { container } = render(
        <SummaryList.Action
          href="#"
          visuallyHiddenText={
            <>
              example key <em>with HTML</em>
            </>
          }
        >
          Edit
        </SummaryList.Action>
      )

      const visuallyHiddenEl = screen.getByText('example key')

      expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
      expect(visuallyHiddenEl).toContainHTML('example key <em>with HTML</em>')
      expect(container).toHaveTextContent('Edit example key with HTML')
      expect(container).toMatchSnapshot()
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
        <SummaryList.Action href="#" visuallyHiddenText="example key" asElement={CustomLink}>
          Edit
        </SummaryList.Action>
      )

      const rowActionEl = screen.getByRole('link', { name: 'Edit example key' })

      expect(rowActionEl).toHaveAttribute('data-custom-link', 'true')
    })

    it('forwards refs', () => {
      const ref = createRef<HTMLAnchorElement>()

      render(
        <SummaryList.Action href="#" visuallyHiddenText="example key" ref={ref}>
          Edit
        </SummaryList.Action>
      )

      const rowActionEl = screen.getByRole('link', { name: 'Edit example key' })

      expect(ref.current).toBe(rowActionEl)
      expect(ref.current).toHaveAttribute('href', '#')
    })
  })
})
