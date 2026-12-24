import classNames from 'classnames'
import { type FC } from 'react'

import { Heading, type HeadingProps } from '#components/typography/Heading.js'

export type FooterHeadingProps = Omit<HeadingProps, 'headingLevel' | 'size'>

export const FooterHeading: FC<FooterHeadingProps> = ({ className, ...rest }) => (
  <Heading
    headingLevel="h2"
    size="s"
    className={classNames('nhsuk-footer__heading', className)}
    {...rest}
  />
)

FooterHeading.displayName = 'Footer.Heading'
