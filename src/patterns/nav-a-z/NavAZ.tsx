import classNames from 'classnames'
import { Children, type ComponentPropsWithoutRef, type FC, type ReactNode, forwardRef } from 'react'

import { type AsElementLink } from '#util/types/LinkTypes.js'
import { childIsOfComponentType } from '#util/types/index.js'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

const processLetters = (
  children: ReactNode[],
  fullAlphabet: boolean | undefined,
  removedLetters: string[] | undefined,
  disabledLetters: string[] | undefined,
  letters: string[] | undefined
) => {
  const letterMap = (letter: string) => {
    if (removedLetters?.includes(letter)) {
      return null
    }
    if (disabledLetters?.includes(letter)) {
      return <NavAZDisabledItem key={letter}>{letter}</NavAZDisabledItem>
    }
    return (
      <NavAZLinkItem key={letter} href={`#${letter}`}>
        {letter}
      </NavAZLinkItem>
    )
  }
  if (children.length) {
    return children
  }
  if (fullAlphabet) {
    return alphabet.split('').map(letterMap)
  }
  if (letters) {
    return letters.map(letterMap)
  }
  return []
}

export interface NavAZProps extends ComponentPropsWithoutRef<'div'> {
  fullAlphabet?: boolean
  removedLetters?: string[]
  disabledLetters?: string[]
  letters?: string[]
}

const NavAZComponent = forwardRef<HTMLElement, NavAZProps>((props, forwardedRef) => {
  const {
    className,
    children,
    fullAlphabet,
    removedLetters,
    disabledLetters,
    letters,
    'aria-label': ariaLabel = 'A to Z Navigation',
    ...rest
  } = props

  const items = Children.toArray(children)

  // Allow letter items via children
  const letterItems = items.filter(
    (child) =>
      childIsOfComponentType(child, NavAZLinkItem) ||
      childIsOfComponentType(child, NavAZDisabledItem)
  )

  // Only content items remain
  const contentItems = items.filter(
    (child) => !(letterItems as readonly ReactNode[]).includes(child)
  )

  const listItems = processLetters(
    letterItems,
    fullAlphabet,
    removedLetters,
    disabledLetters,
    letters
  )

  return (
    <nav
      className={classNames('nhsuk-u-margin-bottom-4', 'nhsuk-u-margin-top-4', className)}
      aria-label={ariaLabel}
      role="navigation"
      ref={forwardedRef}
      {...rest}
    >
      {contentItems}
      {listItems.length ? (
        <ol className="nhsuk-list nhsuk-u-clear nhsuk-u-margin-0">{listItems}</ol>
      ) : null}
    </nav>
  )
})

export const NavAZLinkItem: FC<AsElementLink<HTMLAnchorElement>> = ({
  className,
  asElement: Element = 'a',
  ...rest
}) => (
  <li className="nhsuk-u-margin-bottom-0 nhsuk-u-float-left nhsuk-u-margin-right-1">
    <Element
      className={classNames(
        'nhsuk-u-font-size-22',
        'nhsuk-u-padding-2',
        'nhsuk-u-display-block',
        className
      )}
      {...rest}
    />
  </li>
)

export const NavAZDisabledItem: FC<ComponentPropsWithoutRef<'span'>> = ({ className, ...rest }) => (
  <li className="nhsuk-u-margin-bottom-0 nhsuk-u-float-left nhsuk-u-margin-right-1">
    <span
      className={classNames(
        'nhsuk-u-font-size-22',
        'nhsuk-u-padding-2',
        'nhsuk-u-display-block',
        'nhsuk-u-secondary-text-colour',
        className
      )}
      {...rest}
    />
  </li>
)

NavAZComponent.displayName = 'NavAZ'
NavAZLinkItem.displayName = 'NavAZ.LinkItem'
NavAZDisabledItem.displayName = 'NavAZ.DisabledItem'

export const NavAZ = Object.assign(NavAZComponent, {
  LinkItem: NavAZLinkItem,
  DisabledItem: NavAZDisabledItem
})
