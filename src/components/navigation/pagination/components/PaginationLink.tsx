import { forwardRef } from 'react'

import { ArrowLeftIcon, ArrowRightIcon } from '#components/content-presentation/index.js'
import { type AsElementLink } from '#util/types/LinkTypes.js'

import { PaginationLinkText, type PaginationLinkTextProps } from './PaginationLinkText.js'

export type PaginationLinkProps = PaginationLinkTextProps & AsElementLink<HTMLAnchorElement>

export const PaginationLink = forwardRef<HTMLAnchorElement, PaginationLinkProps>(
  ({ className, asElement: Element = 'a', ...rest }, forwardedRef) => {
    const {
      children,
      labelText,
      previous,
      next,
      current,
      number,
      visuallyHiddenText = `Page ${number}`,
      ...elementRest
    } = rest

    const isPrevious = !!previous && !next
    const isNext = !!next && !previous

    let linkClassName: string | undefined
    let rel: string | undefined

    if (isPrevious) {
      linkClassName = 'nhsuk-pagination__previous'
      rel = 'prev'
    } else if (isNext) {
      linkClassName = 'nhsuk-pagination__next'
      rel = 'next'
    }

    return (
      <Element
        className={className ?? linkClassName}
        aria-label={typeof number === 'number' ? visuallyHiddenText : undefined}
        rel={rel}
        ref={forwardedRef}
        {...elementRest}
      >
        {children && typeof children !== 'string' ? (
          // Legacy pagination previous/next passes icons directly
          <>{children}</>
        ) : (
          // Numbered pagination links determine their own content
          <>
            {isPrevious ? <ArrowLeftIcon /> : null}
            <PaginationLinkText {...rest} labelText={undefined}>
              {children}
            </PaginationLinkText>
            {isNext ? <ArrowRightIcon /> : null}
          </>
        )}
      </Element>
    )
  }
)

PaginationLink.displayName = 'Pagination.Link'
