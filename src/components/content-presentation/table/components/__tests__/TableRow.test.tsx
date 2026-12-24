import { render, screen } from '@testing-library/react'
import { Fragment } from 'react'

import { TableCell, TableRow } from '..'
import { type ITableContext, TableContext, TableSection, TableSectionContext } from '../..'

describe('Table.Row', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <table>
        <tbody>
          <TableRow />
        </tbody>
      </table>
    )

    expect(container).toMatchSnapshot()
  })

  it('renders headers in the first column if responsive', () => {
    const contextValue: ITableContext = {
      firstCellIsHeader: false,
      headings: [
        'A',
        'B',
        <Fragment key="C">
          C<span className="nhsuk-u-visually-hidden"> description</span>
        </Fragment>
      ],
      setHeadings: jest.fn(),
      responsive: true
    }

    render(
      <table>
        <TableContext.Provider value={contextValue}>
          <TableSectionContext.Provider value={TableSection.BODY}>
            <tbody>
              <TableRow>
                <TableCell>1</TableCell>
                <TableCell>2</TableCell>
                <TableCell>3</TableCell>
              </TableRow>
            </tbody>
          </TableSectionContext.Provider>
        </TableContext.Provider>
      </table>
    )

    const tableEl = screen.getByRole('table')
    const cellEls = screen.getAllByRole('cell')
    const headingEls = tableEl.querySelectorAll('.nhsuk-table-responsive__heading')

    expect(cellEls).toHaveLength(3)
    expect(cellEls[0]).toHaveTextContent('A 1')
    expect(cellEls[1]).toHaveTextContent('B 2')
    expect(cellEls[2]).toHaveTextContent('C description 3')

    expect(headingEls).toHaveLength(3)
  })

  it('renders row contents without headers in responsive mode if they are not cells', () => {
    const contextValue: ITableContext = {
      firstCellIsHeader: false,
      headings: ['A', 'B', 'C'],
      setHeadings: jest.fn(),
      responsive: true
    }

    render(
      <table>
        <TableContext.Provider value={contextValue}>
          <TableSectionContext.Provider value={TableSection.BODY}>
            <tbody>
              <TableRow>
                <td>1</td>
                <td>2</td>
                <td>3</td>
              </TableRow>
            </tbody>
          </TableSectionContext.Provider>
        </TableContext.Provider>
      </table>
    )

    const tableEl = screen.getByRole('table')
    const cellEls = screen.getAllByRole('cell')
    const headingEls = tableEl.querySelectorAll('.nhsuk-table-responsive__heading')

    expect(cellEls).toHaveLength(3)
    expect(cellEls[0]).toHaveTextContent('1')
    expect(cellEls[1]).toHaveTextContent('2')
    expect(cellEls[2]).toHaveTextContent('3')

    expect(headingEls).toHaveLength(0)
  })

  it('renders row contents as headers in head section in responsive mode', () => {
    const setHeadings = jest.fn()
    const contextValue: ITableContext = {
      firstCellIsHeader: false,
      headings: ['A', 'B', 'C'],
      setHeadings,
      responsive: true
    }

    render(
      <table>
        <TableContext.Provider value={contextValue}>
          <TableSectionContext.Provider value={TableSection.HEAD}>
            <thead>
              <TableRow>
                <TableCell data-test="cell-1">1</TableCell>
                <TableCell data-test="cell-2">2</TableCell>
                <TableCell data-test="cell-3">3</TableCell>
              </TableRow>
            </thead>
          </TableSectionContext.Provider>
        </TableContext.Provider>
      </table>
    )

    expect(setHeadings).toHaveBeenCalledWith(['1', '2', '3'])
  })

  it('sets headers, skipping contents outside of table cells in responsive mode', () => {
    const setHeadings = jest.fn()
    const contextValue: ITableContext = {
      firstCellIsHeader: false,
      headings: ['A', 'B', 'C'],
      setHeadings,
      responsive: true
    }

    render(
      <table>
        <TableContext.Provider value={contextValue}>
          <TableSectionContext.Provider value={TableSection.HEAD}>
            <thead>
              <TableRow>
                <td data-test="cell-1">1</td>
                <TableCell data-test="cell-2">2</TableCell>
                <td data-test="cell-3">3</td>
              </TableRow>
            </thead>
          </TableSectionContext.Provider>
        </TableContext.Provider>
      </table>
    )

    expect(setHeadings).toHaveBeenCalledWith(['2'])
  })

  it('does not render row contents as headers in head section in normal mode', () => {
    const contextValue: ITableContext = {
      firstCellIsHeader: false,
      headings: ['A', 'B', 'C'],
      setHeadings: jest.fn(),
      responsive: false
    }

    render(
      <table>
        <TableContext.Provider value={contextValue}>
          <TableSectionContext.Provider value={TableSection.HEAD}>
            <thead>
              <TableRow>
                <TableCell>1</TableCell>
                <TableCell>2</TableCell>
                <TableCell>3</TableCell>
              </TableRow>
            </thead>
          </TableSectionContext.Provider>
        </TableContext.Provider>
      </table>
    )

    const tableEl = screen.getByRole('table')
    const cellEls = screen.getAllByRole('columnheader')
    const headingEls = tableEl.querySelectorAll('.nhsuk-table-responsive__heading')

    expect(cellEls).toHaveLength(3)
    expect(cellEls[0]).toHaveTextContent('1')
    expect(cellEls[1]).toHaveTextContent('2')
    expect(cellEls[2]).toHaveTextContent('3')

    expect(headingEls).toHaveLength(0)
  })
})
