import { render, screen, within } from '@testing-library/react'

import { Table } from '../..'

describe('Table.Cell', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Table>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Cell</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    )

    expect(container).toMatchSnapshot()
  })

  it('prints dev warning when used outside of a head or body', () => {
    jest.spyOn(console, 'warn').mockImplementation()

    render(
      <table>
        <thead>
          <tr>
            <Table.Cell>Cell</Table.Cell>
          </tr>
        </thead>
      </table>
    )

    expect(console.warn).toHaveBeenCalled()
    expect(console.warn).toHaveBeenLastCalledWith(
      'Table.Cell used outside of a Table.Head or Table.Body component. Unable to determine section type from context.'
    )
  })

  it('returns th element when inside a Table.Head', () => {
    render(
      <Table>
        <Table.Head>
          <Table.Row>
            <Table.Cell id="test-id">Cell</Table.Cell>
          </Table.Row>
        </Table.Head>
      </Table>
    )

    const cellEl = screen.getByRole('columnheader', { name: 'Cell' })

    expect(cellEl).toHaveProperty('tagName', 'TH')
    expect(cellEl).toHaveClass('nhsuk-table__header')
  })

  it('returns td element when inside a Table.Body', () => {
    render(
      <Table>
        <Table.Body>
          <Table.Row>
            <Table.Cell id="test-id" />
          </Table.Row>
        </Table.Body>
      </Table>
    )

    const cellEl = screen.getByRole('cell')

    expect(cellEl).toHaveProperty('tagName', 'TD')
    expect(cellEl).toHaveClass('nhsuk-table__cell')
  })

  it('adds responsive heading when responsive', () => {
    render(
      <Table responsive>
        <Table.Head>
          <Table.Row>
            <Table.Cell>TestHeading</Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell id="test-id" />
          </Table.Row>
        </Table.Body>
      </Table>
    )

    const cellEl = screen.getByRole('cell')
    const headingEl = within(cellEl).getByText('TestHeading')

    expect(cellEl).toHaveProperty('tagName', 'TD')
    expect(headingEl).toHaveProperty('tagName', 'SPAN')
    expect(headingEl).toHaveClass('nhsuk-table-responsive__heading')
    expect(headingEl).toHaveTextContent(/^TestHeading $/, { normalizeWhitespace: false })
  })

  it('adds the numeric class when `format: numeric` is set', () => {
    render(
      <table>
        <tbody>
          <tr>
            <Table.Cell format="numeric" />
          </tr>
        </tbody>
      </table>
    )

    const cellEl = screen.getByRole('cell')

    expect(cellEl).toHaveProperty('tagName', 'TD')
    expect(cellEl).toHaveClass('nhsuk-table__cell--numeric')
  })

  it('adds the numeric header class when `format: numeric` is set', () => {
    render(
      <table>
        <Table.Head>
          <tr>
            <Table.Cell format="numeric" />
          </tr>
        </Table.Head>
      </table>
    )

    const cellEl = screen.getByRole('columnheader')

    expect(cellEl).toHaveProperty('tagName', 'TH')
    expect(cellEl).toHaveClass('nhsuk-table__header--numeric')
  })

  it('does not add the numeric header when `format: numeric` is omitted', () => {
    render(
      <table>
        <Table.Head>
          <tr>
            <Table.Cell />
          </tr>
        </Table.Head>
        <tbody>
          <tr>
            <Table.Cell />
          </tr>
        </tbody>
      </table>
    )

    const headerEl = screen.getByRole('columnheader')
    const cellEl = screen.getByRole('cell')

    expect(headerEl).toHaveProperty('tagName', 'TH')
    expect(headerEl).not.toHaveClass('nhsuk-table__header--numeric')
    expect(cellEl).toHaveProperty('tagName', 'TD')
    expect(cellEl).not.toHaveClass('nhsuk-table__header--numeric')
  })
})
