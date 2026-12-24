import classNames from 'classnames'
import { type ComponentPropsWithoutRef, type FC } from 'react'

export interface TagProps extends ComponentPropsWithoutRef<'strong'> {
  modifier?:
    | 'white'
    | 'grey'
    | 'green'
    | 'aqua-green'
    | 'blue'
    | 'purple'
    | 'pink'
    | 'red'
    | 'orange'
    | 'yellow'

  /**
   * @deprecated Use `modifier` instead.
   */
  color?: TagProps['modifier']
}

export const Tag: FC<TagProps> = ({
  className,
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  color,
  modifier = color,
  ...rest
}) => (
  <strong
    className={classNames('nhsuk-tag', { [`nhsuk-tag--${modifier}`]: modifier }, className)}
    {...rest}
  />
)

Tag.displayName = 'Tag'
