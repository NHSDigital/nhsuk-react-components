import { render } from '@testing-library/react'

import { renderClient } from '#util/components'

import { Container } from '..'

describe('Container', () => {
  it('matches snapshot', () => {
    const { container } = render(<Container />)

    expect(container).toMatchSnapshot()
  })

  it('adds fluid classes', async () => {
    const { modules } = await renderClient(<Container fluid />, {
      className: 'nhsuk-width-container-fluid'
    })

    const [containerEl] = modules

    expect(containerEl).toBeInTheDocument()
  })
})
