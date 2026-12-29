import { render, screen } from '@testing-library/react'

import { Footer, type FooterContentProps } from '..'

jest.spyOn(console, 'warn').mockImplementation()

describe('Footer', () => {
  it('matches snapshot', () => {
    const { container } = render(<Footer />)

    expect(container).toMatchSnapshot('Footer')
  })

  describe('Footer.Content', () => {
    it('matches snapshot', () => {
      const { container } = render(<Footer.Content />)

      expect(container).toMatchSnapshot('Footer.Content')
    })

    it('sets default column width', () => {
      render(<Footer.Content data-testid="column" />)

      const columnEl = screen.getByTestId('column')

      expect(columnEl).toHaveClass(`nhsuk-grid-column-one-quarter`)
    })

    it.each<FooterContentProps>([
      { width: 'full' },
      { width: 'one-half' },
      { width: 'one-third' },
      { width: 'one-quarter' }
    ])('sets custom column width %s', (props) => {
      render(<Footer.Content {...props} data-testid="column" />)

      const columnEl = screen.getByTestId('column')

      expect(columnEl).toHaveClass(`nhsuk-grid-column-${props.width}`)
    })
  })

  describe('Footer.Copyright', () => {
    it('matches snapshot', () => {
      const { container } = render(<Footer.Copyright />)

      expect(container).toMatchSnapshot('Footer.Copyright')
    })
  })

  describe('Footer.Heading', () => {
    it('matches snapshot', () => {
      const { container } = render(<Footer.Heading />)

      expect(container).toMatchSnapshot('Footer.Heading')
    })
  })

  describe('Footer.List', () => {
    afterEach(() => {
      jest.clearAllMocks()
    })

    it('matches snapshot', () => {
      const { container } = render(<Footer.List />)

      expect(container).toMatchSnapshot('Footer.List')
    })
  })

  describe('Footer.ListItem', () => {
    it('matches snapshot', () => {
      const { container } = render(<Footer.ListItem />)

      expect(container).toMatchSnapshot('Footer.ListItem')
    })
  })

  describe('Footer.ListItemLink', () => {
    it('matches snapshot', () => {
      const { container } = render(<Footer.ListItemLink />)

      expect(container).toMatchSnapshot('Footer.ListItemLink')
    })
  })

  describe('Footer.Meta', () => {
    it('matches snapshot', () => {
      const { container } = render(<Footer.Meta />)

      expect(container).toMatchSnapshot('Footer.Meta')
    })

    it('matches snapshot with list item', () => {
      const { container } = render(
        <Footer.Meta>
          <Footer.ListItem href="#">Example link</Footer.ListItem>
        </Footer.Meta>
      )

      expect(container).toMatchSnapshot()
    })

    it('has default visually hidden text', () => {
      render(
        <Footer.Meta>
          <Footer.ListItem href="#">Example link</Footer.ListItem>
        </Footer.Meta>
      )

      const visuallyHiddenEl = screen.getByRole('heading', { level: 2, name: 'Support links' })

      expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
      expect(visuallyHiddenEl).toHaveTextContent('Support links')
    })

    it('has custom visually hidden text', () => {
      render(
        <Footer.Meta visuallyHiddenText="Custom">
          <Footer.ListItem href="#">Example link</Footer.ListItem>
        </Footer.Meta>
      )

      const visuallyHiddenEl = screen.getByRole('heading', { level: 2, name: 'Custom' })

      expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
      expect(visuallyHiddenEl).toHaveTextContent('Custom')
    })

    it('has custom visually hidden HTML', () => {
      render(
        <Footer.Meta
          visuallyHiddenText={
            <>
              Custom <em>with HTML</em>
            </>
          }
        >
          <Footer.ListItem href="#">Example link</Footer.ListItem>
        </Footer.Meta>
      )

      const visuallyHiddenEl = screen.getByRole('heading', { level: 2, name: 'Custom with HTML' })

      expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
      expect(visuallyHiddenEl).toHaveTextContent('Custom with HTML')
      expect(visuallyHiddenEl).toContainHTML('Custom <em>with HTML</em>')
    })

    it('has default copyright text', () => {
      const { container } = render(<Footer.Meta />)

      expect(container).toContainHTML('<p class="nhsuk-body-s">© NHS England</p>')
    })

    it('has custom copyright text', () => {
      const { container } = render(
        <Footer.Meta>
          <Footer.Copyright>© East London NHS Foundation Trust</Footer.Copyright>
        </Footer.Meta>
      )

      expect(container).toContainHTML(
        '<p class="nhsuk-body-s">© East London NHS Foundation Trust</p>'
      )
    })
  })
})
