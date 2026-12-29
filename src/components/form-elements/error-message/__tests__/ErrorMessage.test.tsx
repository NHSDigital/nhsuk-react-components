import { render, within } from '@testing-library/react'

import { renderClient } from '#util/components'

import { ErrorMessage } from '..'

describe('ErrorMessage', () => {
  it('matches snapshot', () => {
    const { container } = render(<ErrorMessage>Enter NHS number</ErrorMessage>)

    expect(container).toMatchSnapshot('ErrorMessage')
  })

  it('has default visually hidden text', async () => {
    const { modules } = await renderClient(<ErrorMessage>Enter NHS number</ErrorMessage>, {
      className: 'nhsuk-error-message'
    })

    const [errorMessageEl] = modules
    const visuallyHiddenEl = within(errorMessageEl).getByText('Error:')

    expect(errorMessageEl).toHaveTextContent('Error: Enter NHS number')
    expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
  })

  it('has custom visually hidden text', async () => {
    const { modules } = await renderClient(
      <ErrorMessage visuallyHiddenText="Custom">Enter NHS number</ErrorMessage>,
      { className: 'nhsuk-error-message' }
    )

    const [errorMessageEl] = modules
    const visuallyHiddenEl = within(errorMessageEl).getByText('Custom:')

    expect(errorMessageEl).toHaveTextContent('Custom: Enter NHS number')
    expect(visuallyHiddenEl).toHaveClass('nhsuk-u-visually-hidden')
  })

  it('has custom visually hidden HTML', async () => {
    const { container, modules } = await renderClient(
      <ErrorMessage
        visuallyHiddenText={
          <>
            Custom <em>with HTML</em>
          </>
        }
      >
        Enter NHS number
      </ErrorMessage>,
      { className: 'nhsuk-error-message' }
    )

    const [errorMessageEl] = modules

    const visuallyHiddenEl = container.querySelector('.nhsuk-u-visually-hidden')

    expect(errorMessageEl).toHaveTextContent('Custom with HTML: Enter NHS number')
    expect(visuallyHiddenEl).toHaveTextContent('Custom with HTML:')
    expect(visuallyHiddenEl).toContainHTML('Custom <em>with HTML</em>:')
  })

  it('has empty visually hidden text', async () => {
    const { container, modules } = await renderClient(
      <ErrorMessage visuallyHiddenText="">Enter NHS number</ErrorMessage>,
      { className: 'nhsuk-error-message' }
    )

    const [errorMessageEl] = modules

    const visuallyHiddenEl = container.querySelector('.nhsuk-u-visually-hidden')

    expect(errorMessageEl).toHaveTextContent('Enter NHS number')
    expect(visuallyHiddenEl).not.toBeInTheDocument()
  })
})
