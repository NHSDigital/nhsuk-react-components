import { Children, type ReactNode, isValidElement } from 'react'

/**
 * Get text content from React children, including nested elements
 */
export function getTextContent(children: ReactNode): string {
  const items = Children.toArray(children)

  return items
    .map((child) => {
      if (typeof child === 'string' || typeof child === 'number') {
        return `${child}`
      }

      return isValidElement<{ children?: ReactNode }>(child)
        ? getTextContent(child.props.children)
        : ''
    })
    .join('')
}
