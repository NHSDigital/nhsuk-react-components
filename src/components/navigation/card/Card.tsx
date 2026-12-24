import classNames from 'classnames'
import { Children, type ComponentPropsWithoutRef, type ReactNode, forwardRef } from 'react'

import { ChevronRightCircleIcon } from '#components/content-presentation/icons/individual/index.js'
import { type CareCardType, childIsOfComponentType } from '#util/types/index.js'

import {
  CardAction,
  CardDescription,
  CardGroup,
  CardGroupItem,
  CardHeading,
  CardHeadingContainer,
  CardImage,
  CardLink
} from './components/index.js'

export interface CardProps extends ComponentPropsWithoutRef<'div'> {
  clickable?: boolean
  feature?: boolean
  primary?: boolean
  secondary?: boolean
  warning?: boolean
  cardType?: CareCardType
}

const CardComponent = forwardRef<HTMLDivElement, CardProps>((props, forwardedRef) => {
  const {
    className,
    children,
    clickable,
    feature,
    primary,
    secondary,
    warning,
    cardType,
    ...rest
  } = props

  const items = Children.toArray(children)

  // Allow single image
  const imageItem = items.find((child) => childIsOfComponentType(child, CardImage))

  // Allow single heading
  const headingItem = items.find((child) => childIsOfComponentType(child, CardHeading))
  const headingContent = Children.map(headingItem?.props.children, (child) =>
    childIsOfComponentType(child, CardLink) ? child.props.children : child
  )

  const headingText = headingContent?.length ? <>{headingContent}</> : undefined

  // Allow multiple actions
  const actionItems = items.filter((child) => childIsOfComponentType(child, CardAction))

  // Only content items remain
  const contentItems = items.filter(
    (child) =>
      child !== imageItem &&
      child !== headingItem &&
      !(actionItems as readonly ReactNode[]).includes(child)
  )

  // Determine actions item
  const actionsItem = (
    <>
      {actionItems.length === 1 ? (
        <div className="nhsuk-card__actions">
          <CardAction heading={headingText} {...actionItems[0].props} />
        </div>
      ) : null}
      {actionItems.length > 1 ? (
        <ul className="nhsuk-card__actions">
          {actionItems.map(({ key, props }) => (
            <li className="nhsuk-card__action" key={key}>
              <CardAction heading={headingText} {...props} />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  )

  return (
    <div
      className={classNames(
        'nhsuk-card',
        { 'nhsuk-card--clickable': clickable },
        { 'nhsuk-card--feature': feature },
        { 'nhsuk-card--primary': primary },
        { 'nhsuk-card--secondary': secondary },
        { 'nhsuk-card--warning': warning },
        { 'nhsuk-card--care': cardType },
        { [`nhsuk-card--care--${cardType}`]: cardType },
        className
      )}
      ref={forwardedRef}
      {...rest}
    >
      {cardType || actionItems.length ? (
        <>
          {imageItem}
          {headingItem || actionItems.length ? (
            <CardHeadingContainer cardType={cardType}>
              {headingItem}
              {actionsItem}
            </CardHeadingContainer>
          ) : null}
          {contentItems.length ? <div className="nhsuk-card__content">{contentItems}</div> : null}
        </>
      ) : (
        <>
          {imageItem}
          {headingItem || contentItems.length ? (
            <div className="nhsuk-card__content">
              {headingItem}
              {contentItems}
              {primary ? <ChevronRightCircleIcon /> : null}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
})

CardComponent.displayName = 'Card'

export const Card = Object.assign(CardComponent, {
  Heading: CardHeading,
  Description: CardDescription,
  Image: CardImage,
  Link: CardLink,
  Group: CardGroup,
  GroupItem: CardGroupItem,
  Action: CardAction
})
