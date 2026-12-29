import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'

import { Tabs, type TabsTitleProps } from '..'

describe('Tabs', () => {
  it('matches snapshot', async () => {
    const { container } = await renderClient(
      <Tabs>
        <Tabs.Title>Contents</Tabs.Title>
        <Tabs.List>
          <Tabs.ListItem id="past-day">Past day</Tabs.ListItem>
          <Tabs.ListItem id="past-week">Past week</Tabs.ListItem>
          <Tabs.ListItem id="past-month">Past month</Tabs.ListItem>
        </Tabs.List>

        <Tabs.Contents id="past-day">
          <div>Past day contents go here</div>
        </Tabs.Contents>

        <Tabs.Contents id="past-week">
          <div>Past week contents go here</div>
        </Tabs.Contents>

        <Tabs.Contents id="past-month">
          <div>Past month contents go here</div>
        </Tabs.Contents>
      </Tabs>,
      { moduleName: 'nhsuk-tabs' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot (via server)', async () => {
    const { container, element } = renderServer(
      <Tabs>
        <Tabs.Title>Contents</Tabs.Title>
        <Tabs.List>
          <Tabs.ListItem id="past-day">Past day</Tabs.ListItem>
          <Tabs.ListItem id="past-week">Past week</Tabs.ListItem>
          <Tabs.ListItem id="past-month">Past month</Tabs.ListItem>
        </Tabs.List>

        <Tabs.Contents id="past-day">
          <div>Past day contents go here</div>
        </Tabs.Contents>

        <Tabs.Contents id="past-week">
          <div>Past week contents go here</div>
        </Tabs.Contents>

        <Tabs.Contents id="past-month">
          <div>Past month contents go here</div>
        </Tabs.Contents>
      </Tabs>,
      { moduleName: 'nhsuk-tabs' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      moduleName: 'nhsuk-tabs',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('forwards refs', async () => {
    const ref = createRef<HTMLDivElement>()

    const { modules } = await renderClient(
      <Tabs ref={ref}>
        <Tabs.List>
          <Tabs.ListItem id="tab-one">Tab One</Tabs.ListItem>
          <Tabs.ListItem id="tab-two">Tab Two</Tabs.ListItem>
        </Tabs.List>
      </Tabs>,
      { moduleName: 'nhsuk-tabs' }
    )

    const [tabsEl] = modules

    expect(ref.current).toBe(tabsEl)
    expect(ref.current).toHaveClass('nhsuk-tabs')
  })

  it('switches visibility of tabs when clicked', async () => {
    await renderClient(
      <Tabs>
        <Tabs.Title>Contents</Tabs.Title>
        <Tabs.List>
          <Tabs.ListItem id="tab-one">Tab One</Tabs.ListItem>
          <Tabs.ListItem id="tab-two">Tab Two</Tabs.ListItem>
        </Tabs.List>

        <Tabs.Contents id="tab-one">
          <div>Tab one contents go here</div>
        </Tabs.Contents>

        <Tabs.Contents id="tab-two">
          <div>Tab two contents go here</div>
        </Tabs.Contents>
      </Tabs>,
      { moduleName: 'nhsuk-tabs' }
    )

    const [firstListItemEl, secondListItemEl] = screen.getAllByRole('presentation')
    const firstTabEl = screen.getByRole('tab', { name: 'Tab One' })
    const secondTabEl = screen.getByRole('tab', { name: 'Tab Two' })

    expect(firstListItemEl).toContainElement(firstTabEl)
    expect(secondListItemEl).toContainElement(secondTabEl)

    expect(firstListItemEl).toHaveClass('nhsuk-tabs__list-item--selected')
    expect(secondListItemEl).not.toHaveClass('nhsuk-tabs__list-item--selected')

    fireEvent.click(secondTabEl)

    expect(firstListItemEl).not.toHaveClass('nhsuk-tabs__list-item--selected')
    expect(secondListItemEl).toHaveClass('nhsuk-tabs__list-item--selected')
  })

  describe('Tabs.Title', () => {
    it.each<TabsTitleProps>([
      { headingLevel: 'h1' },
      { headingLevel: 'h2' },
      { headingLevel: 'h3' },
      { headingLevel: 'h4' }
    ])('renders with custom heading level $headingLevel', (props) => {
      render(<Tabs.Title {...props}>Test title</Tabs.Title>)

      const titleEl = screen.getByRole('heading', { name: 'Test title' })

      expect(titleEl).toHaveClass('nhsuk-tabs__title')
      expect(titleEl).toHaveProperty('tagName', props.headingLevel?.toUpperCase())
    })
  })

  describe('Tabs.List', () => {
    it('renders expected children', () => {
      render(
        <Tabs.List>
          <div data-testid="list-contents" />
        </Tabs.List>
      )

      const listEl = screen.getByRole('list')
      const listContentsEl = screen.getByTestId('list-contents')

      expect(listEl).toHaveClass('nhsuk-tabs__list')
      expect(listEl).toContainElement(listContentsEl)
    })
  })

  describe('Tabs.ListItem', () => {
    it('sets the href to be the passed in id prop', () => {
      render(
        <Tabs.ListItem id="test-id">
          <div data-testid="list-item-contents" />
        </Tabs.ListItem>
      )

      const tabsItemLinkEl = screen.getByRole('link')

      expect(tabsItemLinkEl).toHaveClass('nhsuk-tabs__tab')
      expect(tabsItemLinkEl).toHaveAttribute('href', '#test-id')
    })

    it('renders expected children', () => {
      render(
        <Tabs.ListItem id="test-id">
          <div data-testid="list-item-contents" />
        </Tabs.ListItem>
      )

      const tabsItemEl = screen.getByRole('listitem')
      const tabsItemLinkEl = screen.getByRole('link')
      const tabsItemContentsEl = screen.getByTestId('list-item-contents')

      expect(tabsItemEl).toHaveClass('nhsuk-tabs__list-item')
      expect(tabsItemEl).toContainElement(tabsItemLinkEl)
      expect(tabsItemLinkEl).toHaveAttribute('href', '#test-id')
      expect(tabsItemLinkEl).toContainElement(tabsItemContentsEl)
    })
  })

  describe('Tab.Contents', () => {
    it('renders expected children', async () => {
      const { modules } = await renderClient(
        <Tabs.Contents id="test-contents">
          <div data-testid="tab-contents" />
        </Tabs.Contents>,
        { className: 'nhsuk-tabs__panel' }
      )

      const [tabsPanelEl] = modules
      const tabsPanelContentsEl = screen.getByTestId('tab-contents')

      expect(tabsPanelEl).toHaveAttribute('id', 'test-contents')
      expect(tabsPanelEl).toContainElement(tabsPanelContentsEl)
    })
  })
})
