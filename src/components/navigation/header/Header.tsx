'use client'

import classNames from 'classnames'
import { type Header as HeaderModule } from 'nhsuk-frontend'
import {
  Children,
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react'

import { Container } from '#components/layout/index.js'
import { childIsOfComponentType } from '#util/types/index.js'

import { HeaderContext, type IHeaderContext } from './HeaderContext.js'
import {
  HeaderAccount,
  HeaderAccountItem,
  HeaderLogo,
  HeaderNavigation,
  HeaderNavigationItem,
  HeaderSearch,
  HeaderServiceName,
  type HeaderServiceNameProps
} from './components/index.js'

export interface HeaderProps extends ComponentPropsWithoutRef<'div'>, HeaderServiceNameProps {
  containerClasses?: string
  white?: boolean
}

const HeaderComponent = forwardRef<HTMLElement, HeaderProps>((props, forwardedRef) => {
  const { className, containerClasses, children, logo, service, organisation, white, ...rest } =
    props

  const moduleRef = useRef<HTMLElement>(null)
  const importRef = useRef<Promise<void>>(null)
  const [instanceError, setInstanceError] = useState<Error>()
  const [instance, setInstance] = useState<HeaderModule>()
  const [menuOpen, setMenuOpen] = useState(false)

  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  useImperativeHandle(forwardedRef, () => moduleRef.current!, [moduleRef])

  useEffect(() => {
    if (!moduleRef.current || importRef.current || instance) {
      if (!instance) {
        return
      }

      // Sync menu open state
      if (menuOpen && !instance.menuIsOpen) {
        instance.openMenu()
      }

      // Sync menu close state
      if (!menuOpen && instance.menuIsOpen) {
        instance.closeMenu()
      }

      return
    }

    importRef.current = import('nhsuk-frontend')
      .then(({ Header }) => setInstance(new Header(moduleRef.current)))
      .catch(setInstanceError)
  }, [moduleRef, importRef, instance, menuOpen])

  const contextValue: IHeaderContext = useMemo(() => {
    return { menuOpen, setMenuOpen }
  }, [menuOpen])

  const items = Children.toArray(children)

  const childSearch = items.find((child) =>
    childIsOfComponentType(child, HeaderSearch, { className: 'nhsuk-header__search' })
  )

  const childAccount = items.find((child) =>
    childIsOfComponentType(child, HeaderAccount, { className: 'nhsuk-header__account' })
  )

  const childNavigation = items.find((child) => child !== childSearch && child !== childAccount)

  if (instanceError) {
    throw instanceError
  }

  return (
    <header
      className={classNames(
        'nhsuk-header',
        { 'nhsuk-header--organisation': !!organisation },
        { 'nhsuk-header--white': !!white },
        className
      )}
      data-module="nhsuk-header"
      role="banner"
      ref={moduleRef}
      {...rest}
    >
      <HeaderContext.Provider value={contextValue}>
        <Container className={classNames('nhsuk-header__container', containerClasses)}>
          <HeaderServiceName logo={logo} organisation={organisation} service={service}>
            <HeaderLogo logo={logo} organisation={organisation} />
          </HeaderServiceName>
          {childSearch}
          {childAccount}
        </Container>
        {childNavigation}
      </HeaderContext.Provider>
    </header>
  )
})

HeaderComponent.displayName = 'Header'

export const Header = Object.assign(HeaderComponent, {
  Account: HeaderAccount,
  AccountItem: HeaderAccountItem,
  Search: HeaderSearch,
  Navigation: HeaderNavigation,
  NavigationItem: HeaderNavigationItem
})
