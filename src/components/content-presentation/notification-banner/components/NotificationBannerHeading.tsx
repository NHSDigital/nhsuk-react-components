'use client'

import classNames from 'classnames'
import { type FC } from 'react'

import { Heading, type HeadingProps } from '#components/typography/Heading.js'

export type NotificationBannerHeadingProps = HeadingProps

export const NotificationBannerHeading: FC<NotificationBannerHeadingProps> = ({
  children,
  className,
  headingLevel = 'h3',
  ...rest
}) => (
  <Heading
    className={classNames('nhsuk-notification-banner__heading', className)}
    headingLevel={headingLevel}
    {...rest}
  >
    {children}
  </Heading>
)

NotificationBannerHeading.displayName = 'NotificationBanner.Heading'
