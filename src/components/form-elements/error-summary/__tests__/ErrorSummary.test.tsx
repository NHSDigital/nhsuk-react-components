import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'

import { ErrorSummary } from '..'

describe('ErrorSummary', () => {
  it('matches snapshot', async () => {
    const { container } = await renderClient(<ErrorSummary />, {
      moduleName: 'nhsuk-error-summary'
    })

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot (via server)', async () => {
    const { container, element } = renderServer(<ErrorSummary />, {
      moduleName: 'nhsuk-error-summary'
    })

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      moduleName: 'nhsuk-error-summary',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('forwards refs', async () => {
    const ref = createRef<HTMLDivElement>()

    const { modules } = await renderClient(<ErrorSummary ref={ref} />, {
      moduleName: 'nhsuk-error-summary'
    })

    const [errorSummaryEl] = modules

    expect(ref.current).toBe(errorSummaryEl)
    expect(ref.current).toHaveClass('nhsuk-error-summary')
  })

  it('is focused automatically', async () => {
    const { modules } = await renderClient(<ErrorSummary />, {
      moduleName: 'nhsuk-error-summary'
    })

    const [errorSummaryEl] = modules

    expect(errorSummaryEl).toHaveFocus()
  })

  it('is focused automatically with forwarded ref', async () => {
    const ref = createRef<HTMLDivElement>()

    const { modules } = await renderClient(<ErrorSummary ref={ref} />, {
      moduleName: 'nhsuk-error-summary'
    })

    const [errorSummaryEl] = modules

    expect(ref.current).toBe(errorSummaryEl)
    expect(errorSummaryEl).toHaveFocus()
  })

  it('has default props', async () => {
    const { modules } = await renderClient(<ErrorSummary />, {
      moduleName: 'nhsuk-error-summary'
    })

    const [errorSummaryEl] = modules
    const alertEl = screen.getByRole('alert')

    expect(errorSummaryEl).toHaveAttribute('tabindex', '-1')
    expect(errorSummaryEl).toContainElement(alertEl)
  })

  it('has default props with forwarded ref', async () => {
    const ref = createRef<HTMLDivElement>()

    const { modules } = await renderClient(<ErrorSummary ref={ref} />, {
      moduleName: 'nhsuk-error-summary'
    })

    const [errorSummaryEl] = modules
    const alertEl = screen.getByRole('alert')

    expect(ref.current).toBe(errorSummaryEl)
    expect(errorSummaryEl).toHaveAttribute('tabindex', '-1')
    expect(errorSummaryEl).toContainElement(alertEl)
  })

  describe('ErrorSummary.Title', () => {
    it('matches snapshot', () => {
      const { container } = render(<ErrorSummary.Title>Title</ErrorSummary.Title>)

      expect(container).toMatchSnapshot('ErrorSummary.Title')
    })

    it('renders a title', () => {
      const { container } = render(<ErrorSummary.Title>Title</ErrorSummary.Title>)

      expect(container).toHaveTextContent('Title')
    })
  })

  describe('ErrorSummary.List', () => {
    it('matches snapshot', () => {
      const { container } = render(<ErrorSummary.List>List</ErrorSummary.List>)

      expect(container).toMatchSnapshot('ErrorSummary.List')
    })

    it('renders children', () => {
      const { container } = render(<ErrorSummary.List>List</ErrorSummary.List>)

      expect(container).toHaveTextContent('List')
    })

    it('renders null with no children', () => {
      render(<ErrorSummary.List />)

      const listEl = screen.queryByRole('list')

      expect(listEl).not.toBeInTheDocument()
    })
  })

  describe('ErrorSummary.ListItem', () => {
    it('matches snapshot for items without links', () => {
      const { container } = render(
        <ErrorSummary.ListItem>List item without link</ErrorSummary.ListItem>
      )

      expect(container).toMatchSnapshot()
    })

    it('matches snapshot for items with links', () => {
      const { container } = render(
        <ErrorSummary.ListItem href="#example-error-1">List item with link</ErrorSummary.ListItem>
      )

      expect(container).toMatchSnapshot()
    })

    it('renders children', () => {
      render(
        <ErrorSummary.ListItem href="#example-error-1">List item with link</ErrorSummary.ListItem>
      )

      const errorLinkEl = screen.getByRole('link')

      expect(errorLinkEl).toHaveTextContent('List item with link')
      expect(errorLinkEl).toHaveAttribute('href', '#example-error-1')
    })

    it('renders null with no children', () => {
      render(<ErrorSummary.ListItem />)

      const listItemEl = screen.queryByRole('listitem')

      expect(listItemEl).not.toBeInTheDocument()
    })
  })
})
