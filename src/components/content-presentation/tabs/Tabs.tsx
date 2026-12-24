'use client'

import classNames from 'classnames'
import { type Tabs as TabsModule } from 'nhsuk-frontend'
import {
  type ComponentPropsWithoutRef,
  type FC,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react'

import { Heading, type HeadingProps } from '#components/typography/Heading.js'

export type TabsProps = ComponentPropsWithoutRef<'div'>

export type TabsTitleProps = HeadingProps

export type TabsListProps = ComponentPropsWithoutRef<'ul'>

export interface TabsListItemProps extends ComponentPropsWithoutRef<'a'> {
  id: string
}

export interface TabsContentsProps extends ComponentPropsWithoutRef<'div'> {
  id: string
}

export const TabsTitle: FC<TabsTitleProps> = ({
  children,
  className,
  headingLevel = 'h2',
  ...rest
}) => (
  <Heading
    className={classNames('nhsuk-tabs__title', className)}
    headingLevel={headingLevel}
    {...rest}
  >
    {children}
  </Heading>
)

export const TabsList: FC<TabsListProps> = ({ children, className, ...rest }) => (
  <ul className={classNames('nhsuk-tabs__list', className)} {...rest}>
    {children}
  </ul>
)

export const TabsListItem: FC<TabsListItemProps> = ({ children, className, id, ...rest }) => (
  <li className="nhsuk-tabs__list-item">
    <a className={classNames('nhsuk-tabs__tab', className)} href={`#${id}`} {...rest}>
      {children}
    </a>
  </li>
)

export const TabsContents: FC<TabsContentsProps> = ({ children, className, id, ...rest }) => (
  <div className={classNames('nhsuk-tabs__panel', className)} id={id} {...rest}>
    {children}
  </div>
)

const TabsComponent = forwardRef<HTMLDivElement, TabsProps>((props, forwardedRef) => {
  const { children, className, ...rest } = props

  const moduleRef = useRef<HTMLDivElement>(null)
  const importRef = useRef<Promise<void>>(null)
  const [instanceError, setInstanceError] = useState<Error>()
  const [instance, setInstance] = useState<TabsModule>()

  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  useImperativeHandle(forwardedRef, () => moduleRef.current!, [moduleRef])

  useEffect(() => {
    if (!moduleRef.current || importRef.current || instance) {
      return
    }

    importRef.current = import('nhsuk-frontend')
      .then(({ Tabs }) => setInstance(new Tabs(moduleRef.current)))
      .catch(setInstanceError)
  }, [moduleRef, importRef, instance])

  if (instanceError) {
    throw instanceError
  }

  return (
    <div
      className={classNames('nhsuk-tabs', className)}
      data-module="nhsuk-tabs"
      ref={moduleRef}
      {...rest}
    >
      {children}
    </div>
  )
})

TabsComponent.displayName = 'Tabs'
TabsTitle.displayName = 'Tabs.Title'
TabsList.displayName = 'Tabs.List'
TabsListItem.displayName = 'Tabs.ListItem'
TabsContents.displayName = 'Tabs.Contents'

export const Tabs = Object.assign(TabsComponent, {
  Title: TabsTitle,
  List: TabsList,
  ListItem: TabsListItem,
  Contents: TabsContents
})
