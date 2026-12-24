'use client'

import classNames from 'classnames'
import { type ComponentPropsWithoutRef, type FC, useContext } from 'react'

import { useDevWarning } from '#util/hooks/index.js'

import { type ITableContext, TableContext } from '../TableContext.js'
import { TableSection, TableSectionContext } from '../TableSectionContext.js'

const CellOutsideOfSectionWarning =
  'Table.Cell used outside of a Table.Head or Table.Body component. Unable to determine section type from context.'

export interface TableCellProps
  extends ComponentPropsWithoutRef<'th'>, ComponentPropsWithoutRef<'td'> {
  index?: number
  format?: 'numeric'
}

export const TableCell: FC<TableCellProps> = ({
  className,
  format,
  children,
  index = -1,
  ...rest
}) => {
  const { firstCellIsHeader, headings, responsive } = useContext<ITableContext>(TableContext)
  const section = useContext<TableSection>(TableSectionContext)

  useDevWarning(CellOutsideOfSectionWarning, () => section === TableSection.NONE)

  const isColHeader = section === TableSection.HEAD
  const isRowHeader = section === TableSection.BODY && firstCellIsHeader && index === 0
  const headerRole = isRowHeader ? 'rowheader' : 'columnheader'

  return (
    <>
      {isColHeader || isRowHeader ? (
        <th
          className={classNames(
            'nhsuk-table__header',
            { [`nhsuk-table__header--${format}`]: !!format && !isRowHeader },
            className
          )}
          scope={isRowHeader ? 'row' : 'col'}
          role={responsive ? headerRole : undefined}
          {...rest}
        >
          {children}
        </th>
      ) : (
        <td
          className={classNames(
            'nhsuk-table__cell',
            { [`nhsuk-table__cell--${format}`]: !!format },
            className
          )}
          role={responsive ? 'cell' : undefined}
          {...rest}
        >
          {responsive && !!headings[index] && (
            <span className="nhsuk-table-responsive__heading" aria-hidden>
              {headings[index]}{' '}
            </span>
          )}
          {responsive && typeof children !== 'string' ? <span>{children}</span> : <>{children}</>}
        </td>
      )}
    </>
  )
}

TableCell.displayName = 'Table.Cell'
