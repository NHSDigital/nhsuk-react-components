import { render } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient } from '#util/components'

import { TableContainer } from '..'

describe('TableContainer', () => {
  it('matches snapshot', () => {
    const { container } = render(<TableContainer />)

    expect(container).toMatchSnapshot()
  })

  it('forwards refs', async () => {
    const ref = createRef<HTMLDivElement>()

    const { modules } = await renderClient(<TableContainer ref={ref} />, {
      className: 'nhsuk-table-container'
    })

    const [containerEl] = modules

    expect(ref.current).toBe(containerEl)
    expect(ref.current).toHaveClass('nhsuk-table-container')
  })
})
