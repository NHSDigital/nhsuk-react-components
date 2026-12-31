import { fireEvent, screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'

import { DateInput, type DateInputChangeEvent } from '..'

describe('DateInput', () => {
  it('matches snapshot', async () => {
    const { container } = await renderClient(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        id="date-input"
      />,
      { className: 'nhsuk-date-input' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with error message', async () => {
    const { container } = await renderClient(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        error="Date of birth must include a day"
        id="date-input"
      />,
      { className: 'nhsuk-date-input' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with HTML in props', async () => {
    const { container } = await renderClient(
      <DateInput
        legend={
          <>
            <span className="nhsuk-caption-l">Example</span> Legend text
          </>
        }
        legendProps={{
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
        id="date-input"
      />,
      { className: 'nhsuk-date-input' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with custom date fields', async () => {
    const { container } = await renderClient(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        id="date-input"
      >
        <DateInput.Day defaultValue="31" />
        <DateInput.Month defaultValue="3" />
        <DateInput.Year defaultValue="1984" />
      </DateInput>,
      { className: 'nhsuk-date-input' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with custom date field errors only', async () => {
    const { container } = await renderClient(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        id="date-input"
      >
        <DateInput.Day error />
        <DateInput.Month error />
        <DateInput.Year error />
      </DateInput>,
      { className: 'nhsuk-date-input' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with custom date fields and error message', async () => {
    const { container } = await renderClient(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        error="Date of birth must include a day"
        id="date-input"
      >
        <DateInput.Day />
        <DateInput.Month defaultValue="3" error={false} />
        <DateInput.Year defaultValue="1984" error={false} />
      </DateInput>,
      { className: 'nhsuk-date-input' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot (via server)', async () => {
    const { container, element } = renderServer(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        id="date-input"
      />,
      { className: 'nhsuk-date-input' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      className: 'nhsuk-date-input',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('forwards refs', async () => {
    const groupRef = createRef<HTMLDivElement>()
    const moduleRef = createRef<HTMLDivElement>()
    const fieldRefs = [
      createRef<HTMLInputElement>(),
      createRef<HTMLInputElement>(),
      createRef<HTMLInputElement>()
    ]

    const { modules } = await renderClient(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        formGroupProps={{ ref: groupRef }}
        ref={moduleRef}
      >
        <DateInput.Day ref={fieldRefs[0]} />
        <DateInput.Month ref={fieldRefs[1]} />
        <DateInput.Year ref={fieldRefs[2]} />
      </DateInput>,
      { className: 'nhsuk-date-input' }
    )

    const [moduleEl] = modules

    const groupEl = moduleEl.closest('.nhsuk-form-group')
    const inputEls = screen.getAllByRole('textbox')

    expect(groupRef.current).toBe(groupEl)
    expect(groupRef.current).toHaveClass('nhsuk-form-group')

    expect(moduleRef.current).toBe(moduleEl)
    expect(moduleRef.current).toHaveClass('nhsuk-date-input')

    expect(fieldRefs[0].current).toBe(inputEls[0])
    expect(fieldRefs[0].current).toHaveClass('nhsuk-date-input__input')

    expect(fieldRefs[1].current).toBe(inputEls[1])
    expect(fieldRefs[1].current).toHaveClass('nhsuk-date-input__input')

    expect(fieldRefs[2].current).toBe(inputEls[2])
    expect(fieldRefs[2].current).toHaveClass('nhsuk-date-input__input')
  })

  it('sets fieldset aria-describedby attribute with hint', async () => {
    await renderClient(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        id="example"
      />,
      { className: 'nhsuk-date-input' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute('aria-describedby', 'example--hint')
  })

  it('sets fieldset aria-describedby attribute with error message and hint', async () => {
    await renderClient(
      <DateInput
        legend="What is your date of birth?"
        legendProps={{ size: 'l' }}
        hint="For example, 15 3 1984"
        error="Enter your date of birth"
        id="example"
      />,
      { className: 'nhsuk-date-input' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute('aria-describedby', 'example--hint example--error-message')
  })

  it('appends existing fieldset aria-describedby attribute with error message and hint', async () => {
    await renderClient(
      <>
        <p id="guidance">Example guidance</p>
        <DateInput
          legend="What is your date of birth?"
          legendProps={{ size: 'l' }}
          fieldsetProps={{ 'aria-describedby': 'guidance' }}
          hint="For example, 15 3 1984"
          error="Enter your date of birth"
          id="example"
        />
      </>,
      { className: 'nhsuk-date-input' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute(
      'aria-describedby',
      'guidance example--hint example--error-message'
    )
  })

  it('invokes the provided onChange function prop if provided', async () => {
    const onChange = jest.fn<unknown, [DateInputChangeEvent]>()

    const { modules } = await renderClient(<DateInput onChange={onChange} />, {
      className: 'nhsuk-input'
    })

    const [dayInput, monthInput, yearInput] = modules

    fireEvent.change(dayInput, { target: { value: '21' } })

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange.mock.lastCall?.[0].target.value).toEqual({
      day: '21',
      month: '',
      year: ''
    })

    fireEvent.change(monthInput, { target: { value: '3' } })

    expect(onChange).toHaveBeenCalledTimes(2)
    expect(onChange.mock.lastCall?.[0].target.value).toEqual({
      day: '21',
      month: '3',
      year: ''
    })

    fireEvent.change(yearInput, { target: { value: '2024' } })

    expect(onChange).toHaveBeenCalledTimes(3)
    expect(onChange.mock.lastCall?.[0].target.value).toEqual({
      day: '21',
      month: '3',
      year: '2024'
    })
  })
})
