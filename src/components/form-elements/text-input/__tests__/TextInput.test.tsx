import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'
import { type InputWidth } from '#util/types'

import { TextInput } from '..'

describe('TextInput', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('matches snapshot', async () => {
    const { container } = await renderClient(
      <TextInput label="What is your NHS number?" labelProps={{ size: 'l' }} id="nhs-number" />,
      { className: 'nhsuk-input' }
    )

    expect(container).toMatchSnapshot('TextInput')
  })

  it('matches snapshot with HTML in props', async () => {
    const { container } = await renderClient(
      <TextInput
        label={
          <>
            <span className="nhsuk-caption-l">Example</span> Label text
          </>
        }
        labelProps={{
          isPageHeading: true,
          size: 'l'
        }}
        hint={
          <>
            Hint text <em>with HTML</em>
          </>
        }
        error={
          <>
            Error text <em>with HTML</em>
          </>
        }
        id="nhs-number"
      />,
      { className: 'nhsuk-input' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot (via server)', async () => {
    const { container, element } = renderServer(
      <TextInput label="What is your NHS number?" labelProps={{ size: 'l' }} id="nhs-number" />,
      { className: 'nhsuk-input' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      className: 'nhsuk-input',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('forwards refs', async () => {
    const groupRef = createRef<HTMLDivElement>()
    const fieldRef = createRef<HTMLInputElement>()

    const { modules } = await renderClient(
      <TextInput formGroupProps={{ ref: groupRef }} ref={fieldRef} />,
      { className: 'nhsuk-form-group' }
    )

    const [groupEl] = modules
    const inputEl = screen.getByRole('textbox')

    expect(groupRef.current).toBe(groupEl)
    expect(groupRef.current).toHaveClass('nhsuk-form-group')

    expect(fieldRef.current).toBe(inputEl)
    expect(fieldRef.current).toHaveClass('nhsuk-input')
  })

  it('should handle DOM events where ref exists', async () => {
    const ref = createRef<HTMLInputElement>()
    const mock = jest.fn()

    const handleClick = () => {
      if (!ref.current) return
      mock()
    }

    const { modules } = await renderClient(<TextInput onClick={handleClick} ref={ref} />, {
      className: 'nhsuk-input'
    })

    const [textInputEl] = modules
    textInputEl.click()

    expect(mock).toHaveBeenCalledTimes(1)
  })

  it.each<InputWidth>(['5', '10'])(
    'sets the provided input width if specified with %s',
    (width) => {
      render(<TextInput width={width} />)

      const inputEl = screen.getByRole('textbox')

      expect(inputEl).toHaveClass(`nhsuk-input--width-${width}`)
    }
  )

  it('does not set an input width if not specified', () => {
    render(<TextInput />)

    const inputEl = screen.getByRole('textbox')

    expect(inputEl.className).not.toContain('nhsuk-input--width')
  })

  it('sets the error class when error message is provided', async () => {
    const { modules } = await renderClient(
      <>
        <TextInput error={undefined} />
        <TextInput error="Enter NHS number" />
      </>,
      { className: 'nhsuk-input' }
    )

    const [inputEl1, inputEl2] = modules

    expect(inputEl1).not.toHaveClass('nhsuk-input--error')
    expect(inputEl2).toHaveClass('nhsuk-input--error')
  })

  it('sets the provided input width if specified', () => {
    render(<TextInput width="5" />)

    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveClass('nhsuk-input--width-5')
  })

  it.each<{ prefix: string; suffix?: string }>([
    {
      prefix: '£',
      suffix: 'per item'
    },
    {
      prefix: '£',
      suffix: undefined
    }
  ])('renders expected prefix when provided $prefix and $suffix', async ({ prefix, suffix }) => {
    const { modules } = await renderClient(<TextInput prefix={prefix} suffix={suffix} />, {
      className: 'nhsuk-input-wrapper'
    })

    const [wrapperEl] = modules
    const prefixEl = screen.getByText(prefix)
    const inputEl = screen.getByRole('textbox')

    expect(prefixEl).toHaveClass('nhsuk-input-wrapper__prefix')
    expect(prefixEl).toHaveTextContent(prefix)
    expect(wrapperEl).toContainElement(prefixEl)
    expect(wrapperEl).toContainElement(inputEl)
  })

  it.each<{ prefix?: string; suffix: string }>([
    {
      prefix: '£',
      suffix: 'per item'
    },
    {
      prefix: undefined,
      suffix: 'per item'
    }
  ])('renders expected suffix when provided $prefix and $suffix', async ({ prefix, suffix }) => {
    const { modules } = await renderClient(<TextInput prefix={prefix} suffix={suffix} />, {
      className: 'nhsuk-input-wrapper'
    })

    const [wrapperEl] = modules
    const suffixEl = screen.getByText(suffix)
    const inputEl = screen.getByRole('textbox')

    expect(suffixEl).toHaveClass('nhsuk-input-wrapper__suffix')
    expect(suffixEl).toHaveTextContent(suffix)
    expect(wrapperEl).toContainElement(suffixEl)
    expect(wrapperEl).toContainElement(inputEl)
  })

  it.each<{ prefix?: string; suffix?: string }>([
    {
      prefix: undefined,
      suffix: 'per item'
    },
    {
      prefix: undefined,
      suffix: undefined
    }
  ])('renders no prefix when provided $prefix and $suffix', async ({ prefix, suffix }) => {
    const { modules } = await renderClient(<TextInput prefix={prefix} suffix={suffix} />, {
      className: 'nhsuk-form-group'
    })

    const [groupEl] = modules
    const prefixEl = groupEl.querySelector('.nhsuk-input-wrapper__prefix')

    expect(prefixEl).not.toBeInTheDocument()
  })

  it.each<{ prefix?: string; suffix?: string }>([
    {
      prefix: '£',
      suffix: undefined
    },
    {
      prefix: undefined,
      suffix: undefined
    }
  ])('renders no suffix when provided $prefix and $suffix', async ({ prefix, suffix }) => {
    const { modules } = await renderClient(<TextInput prefix={prefix} suffix={suffix} />, {
      className: 'nhsuk-form-group'
    })

    const [groupEl] = modules
    const suffixEl = groupEl.querySelector('.nhsuk-input-wrapper__suffix')

    expect(suffixEl).not.toBeInTheDocument()
  })

  it('renders no wrapper when prefix and suffix are not provided', async () => {
    const { modules } = await renderClient(<TextInput />, {
      className: 'nhsuk-form-group'
    })

    const [groupEl] = modules
    const wrapperEl = groupEl.querySelector('.nhsuk-input-wrapper')
    const prefixEl = groupEl.querySelector('.nhsuk-input-wrapper__prefix')
    const suffixEl = groupEl.querySelector('.nhsuk-input-wrapper__suffix')

    expect(wrapperEl).not.toBeInTheDocument()
    expect(prefixEl).not.toBeInTheDocument()
    expect(suffixEl).not.toBeInTheDocument()
  })
})
