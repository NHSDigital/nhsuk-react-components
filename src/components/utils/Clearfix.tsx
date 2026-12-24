import classNames from 'classnames'
import { type ComponentPropsWithoutRef, type FC } from 'react'

export const Clearfix: FC<ComponentPropsWithoutRef<'div'>> = ({ className, ...rest }) => (
  <div className={classNames('nhsuk-u-clear', className)} {...rest} />
)
