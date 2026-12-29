import { render, screen } from '@testing-library/react'
import { type ComponentPropsWithoutRef } from 'react'

import { renderClient } from '#util/components'

import { Tag } from '..'

describe('Tag', () => {
  it('matches snapshot', () => {
    const { container } = render(<Tag>Active</Tag>)

    expect(container).toMatchSnapshot()
  })

  it('renders a nhsuk-tag class', () => {
    render(<Tag>Active</Tag>)

    const tagEl = screen.getByText('Active')

    expect(tagEl).toHaveProperty('tagName', 'STRONG')
    expect(tagEl).toHaveClass('nhsuk-tag')
  })

  it.each<ComponentPropsWithoutRef<typeof Tag>['modifier']>([
    'white',
    'grey',
    'green',
    'aqua-green',
    'blue',
    'purple',
    'pink',
    'red',
    'orange',
    'yellow'
  ])('adds colour class %s', async (colour) => {
    const { modules } = await renderClient(<Tag modifier={colour} />, {
      className: 'nhsuk-tag'
    })

    const [tagEl] = modules

    expect(tagEl).toHaveProperty('tagName', 'STRONG')
    expect(tagEl).toHaveClass(`nhsuk-tag--${colour}`)
  })
})
