import { render } from '@testing-library/react'

import { renderClient } from '#util/components'

import { Col } from '..'

describe('Col', () => {
  it('matches snapshot', () => {
    const { container } = render(<Col width="full" />)

    expect(container).toMatchSnapshot('Col')
  })

  it('renders a grid column', async () => {
    const { modules } = await renderClient(<Col width="full" />, {
      className: 'nhsuk-grid-column-full'
    })

    const [colEl] = modules

    expect(colEl).toBeInTheDocument()
  })
})
