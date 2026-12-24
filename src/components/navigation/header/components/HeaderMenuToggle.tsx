import classNames from 'classnames'
import { type ComponentPropsWithoutRef, type FC } from 'react'

export type HeaderMenuToggleProps = ComponentPropsWithoutRef<'button'>

export const HeaderMenuToggle: FC<HeaderMenuToggleProps> = ({ className, ...rest }) => (
  <li className="nhsuk-header__menu" hidden>
    <button
      className={classNames('nhsuk-header__menu-toggle nhsuk-header__navigation-link', className)}
      id="toggle-menu"
      aria-expanded="false"
      {...rest}
    >
      <span className="nhsuk-u-visually-hidden">Browse </span>More
    </button>
  </li>
)
