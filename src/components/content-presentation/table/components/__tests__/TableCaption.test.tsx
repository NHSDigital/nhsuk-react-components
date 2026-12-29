import { render, screen } from '@testing-library/react'

import { type NHSUKSize } from '#util/types/NHSUKTypes.js'

import { TableCaption } from '..'
import { Table } from '../..'

describe('TableCaption', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Table>
        <TableCaption>Caption</TableCaption>
      </Table>
    )

    expect(container).toMatchSnapshot()
  })

  it.each<NHSUKSize>(['s', 'm', 'l', 'xl'])('renders with custom size %s', (size) => {
    const { container } = render(
      <Table>
        <TableCaption size={size}>Caption</TableCaption>
      </Table>
    )

    const captionEl = screen.getByText('Caption')

    expect(captionEl).toHaveProperty('tagName', 'CAPTION')
    expect(captionEl).toHaveTextContent('Caption')
    expect(captionEl).toHaveClass(`nhsuk-table__caption--${size}`)

    expect(container).toMatchSnapshot()
  })
})
