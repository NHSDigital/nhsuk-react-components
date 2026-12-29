import { render, screen } from '@testing-library/react'

import { type HeadingProps } from '#components/typography/Heading.js'
import { renderClient, renderServer } from '#util/components'
import { type CareCardType } from '#util/types'

import { Card, type CardProps } from '..'

describe('Card', () => {
  it('matches snapshot with single action', async () => {
    const { container } = await renderClient(
      <Card>
        <Card.Heading>Regional Manager</Card.Heading>
        <Card.Action href="#/delete">Delete</Card.Action>
        <Card.Description>Karen Francis</Card.Description>
      </Card>,
      { className: 'nhsuk-card' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with multiple actions', async () => {
    const { container } = await renderClient(
      <Card>
        <Card.Heading>Regional Manager</Card.Heading>
        <Card.Action href="#/delete">Delete</Card.Action>
        <Card.Action href="#/withdraw">Withdraw</Card.Action>
        <Card.Description>Karen Francis</Card.Description>
      </Card>,
      { className: 'nhsuk-card' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with multiple actions (via server)', async () => {
    const { container, element } = renderServer(
      <Card>
        <Card.Heading>Regional Manager</Card.Heading>
        <Card.Action href="#/delete">Delete</Card.Action>
        <Card.Action href="#/withdraw">Withdraw</Card.Action>
        <Card.Description>Karen Francis</Card.Description>
      </Card>,
      { className: 'nhsuk-card' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      className: 'nhsuk-card',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('can render Card.Link as different elements', () => {
    render(
      <Card clickable>
        <Card.Heading>
          <Card.Link asElement="button" type="button">
            Click me!
          </Card.Link>
        </Card.Heading>
      </Card>
    )

    const linkEl = screen.getByRole('button', { name: 'Click me!' })

    expect(linkEl).toHaveClass('nhsuk-card__link')
    expect(linkEl).toHaveTextContent(/^Click me!$/)
  })

  it('adds clickable modifier', async () => {
    const { modules } = await renderClient(
      <Card clickable>
        <Card.Heading size="m">
          <Card.Link href="#">Introduction to care and support</Card.Link>
        </Card.Heading>
        <Card.Description>
          A quick guide for people who have care and support needs and their carers
        </Card.Description>
      </Card>,
      { className: 'nhsuk-card' }
    )

    const [cardEl] = modules

    expect(cardEl).toHaveClass('nhsuk-card--clickable')
  })

  it.each<{ modifier: keyof CardProps }>([
    { modifier: 'clickable' },
    { modifier: 'feature' },
    { modifier: 'primary' },
    { modifier: 'secondary' },
    { modifier: 'warning' }
  ])('adds $modifier card type modifier', async ({ modifier }) => {
    const { modules } = await renderClient(
      <Card {...{ [modifier]: true }}>
        <Card.Heading>Example card heading</Card.Heading>
        <Card.Description>Example card description</Card.Description>
      </Card>,
      { className: 'nhsuk-card' }
    )

    const [cardEl] = modules
    const cardHeadingEl = screen.getByRole('heading', { name: 'Example card heading' })

    expect(cardEl).toHaveClass(`nhsuk-card--${modifier}`)
    expect(cardEl).toContainElement(cardHeadingEl)
    expect(cardHeadingEl).toHaveClass('nhsuk-card__heading')
    expect(cardHeadingEl).toHaveProperty('tagName', 'H2')
  })

  it.each<Required<Pick<HeadingProps, 'size'>>>([
    { size: 's' },
    { size: 'm' },
    { size: 'l' },
    { size: 'xl' }
  ])('renders the heading with custom size $size', (props) => {
    render(
      <Card>
        <Card.Heading {...props}>Example card heading</Card.Heading>
      </Card>
    )

    const cardHeadingEl = screen.getByRole('heading', { name: 'Example card heading' })

    expect(cardHeadingEl).toHaveClass('nhsuk-card__heading', `nhsuk-heading-${props.size}`)
  })

  describe('Care card variant', () => {
    describe.each<{
      heading: string
      cardType: CareCardType
      visuallyHidden: string
    }>([
      {
        heading: 'Non urgent heading (blue)',
        cardType: 'non-urgent',
        visuallyHidden: 'Non-urgent advice'
      },
      {
        heading: 'Urgent heading (red)',
        cardType: 'urgent',
        visuallyHidden: 'Urgent advice'
      },
      {
        heading: 'Emergency heading (red and black)',
        cardType: 'emergency',
        visuallyHidden: 'Immediate action required'
      }
    ])('$cardType', ({ heading, cardType, visuallyHidden }) => {
      it('matches the snapshot', () => {
        const { container } = render(
          <Card cardType={cardType}>
            <Card.Heading>{heading}</Card.Heading>
          </Card>
        )

        expect(container).toMatchSnapshot()
      })

      it('adds classes to card', async () => {
        const { modules } = await renderClient(
          <Card cardType={cardType}>
            <Card.Heading>{heading}</Card.Heading>
          </Card>,
          { className: 'nhsuk-card' }
        )

        const [cardEl] = modules

        expect(cardEl).toHaveClass('nhsuk-card--care')
        expect(cardEl).toHaveClass(`nhsuk-card--care--${cardType}`)
      })

      it('renders the heading with the expected hidden text', () => {
        render(
          <Card cardType={cardType}>
            <Card.Heading>{heading}</Card.Heading>
          </Card>
        )

        const headingEl = screen.getByRole('heading', { level: 2 })

        expect(headingEl).toHaveTextContent(`${visuallyHidden}: ${heading}`)
      })

      it('renders the heading with custom visually hidden text', () => {
        render(
          <Card cardType={cardType}>
            <Card.Heading visuallyHiddenText="Custom">{heading}</Card.Heading>
          </Card>
        )

        const headingEl = screen.getByRole('heading', { level: 2 })

        expect(headingEl).toHaveTextContent(`Custom: ${heading}`)
      })

      it('renders the heading with custom visually hidden HTML', () => {
        render(
          <Card cardType={cardType}>
            <Card.Heading
              visuallyHiddenText={
                <>
                  Custom <em>with HTML</em>
                </>
              }
            >
              {heading}
            </Card.Heading>
          </Card>
        )

        const headingEl = screen.getByRole('heading', { level: 2 })

        expect(headingEl).toHaveTextContent(`Custom with HTML: ${heading}`)
        expect(headingEl).toContainHTML('Custom <em>with HTML</em>')
      })

      it('renders the heading with custom heading level', () => {
        render(
          <Card cardType={cardType}>
            <Card.Heading headingLevel="h3">{heading}</Card.Heading>
          </Card>
        )

        const headingEl = screen.getByRole('heading', { level: 3 })

        expect(headingEl).toHaveTextContent(`${visuallyHidden}: ${heading}`)
      })

      it.each<Required<Pick<HeadingProps, 'size'>>>([
        { size: 's' },
        { size: 'm' },
        { size: 'l' },
        { size: 'xl' }
      ])('renders the heading with custom size $size', (props) => {
        render(
          <Card cardType={cardType}>
            <Card.Heading {...props}>Example card heading</Card.Heading>
          </Card>
        )

        const cardHeadingEl = screen.getByRole('heading', { level: 2 })

        expect(cardHeadingEl).toHaveClass('nhsuk-card__heading', `nhsuk-heading-${props.size}`)
      })
    })
  })

  describe('Card.Group', () => {
    it('matches snapshot', () => {
      const { container } = render(
        <Card.Group>
          <Card.GroupItem width="one-half">
            <Card>
              <Card.Heading>Test Card 1</Card.Heading>
              <Card.Description>Test Card 1 Description</Card.Description>
            </Card>
          </Card.GroupItem>
          <Card.GroupItem width="one-half">
            <Card>
              <Card.Heading>Test Card 2</Card.Heading>
              <Card.Description>Test Card 2 Description</Card.Description>
            </Card>
          </Card.GroupItem>
        </Card.Group>
      )

      expect(container).toMatchSnapshot()
    })
  })
})
