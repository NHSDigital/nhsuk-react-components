import { screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'

import { type TextInputProps } from '#components/form-elements'
import { renderClient, renderServer } from '#util/components'

import { FormGroup } from '..'

expect.extend(toHaveNoViolations)

describe('FormGroup', () => {
  it('matches snapshot', async () => {
    const { container } = await renderClient(
      <FormGroup<TextInputProps, 'input'> id="testId">{(props) => <input {...props} />}</FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with multiple children', async () => {
    const { container } = await renderClient(
      <FormGroup<TextInputProps, 'input'> id="testId">
        {(props) => <input key="input" {...props} />}
        {(props) => <button key="button" aria-controls={props.id} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot (via server)', async () => {
    const { container, element } = renderServer(
      <FormGroup<TextInputProps, 'input'> id="testId">{(props) => <input {...props} />}</FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      className: 'nhsuk-form-group',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('matches snapshot with multiple children (via server)', async () => {
    const { container, element } = renderServer(
      <FormGroup<TextInputProps, 'input'> id="testId">
        {(props) => <input key="input" {...props} />}
        {(props) => <button key="button" aria-controls={props.id} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      className: 'nhsuk-form-group',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('generates a random ID for the input', async () => {
    await renderClient(
      <FormGroup<TextInputProps, 'input'>>{(props) => <input {...props} />}</FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveAttribute('id', expect.stringMatching(/^.{11}$/))
    expect(inputEl).toHaveAttribute('id', expect.stringContaining('input'))
  })

  it('allows passing of custom IDs', async () => {
    await renderClient(
      <FormGroup<TextInputProps, 'input'> id="TestID2ElectricBoogaloo">
        {(props) => <input {...props} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveAttribute('id', 'TestID2ElectricBoogaloo')
  })

  it('passes correct props for hint (generated id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'> hint="This is a test hint">
        {(props) => <input {...props} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const [groupEl] = modules
    const hintEl = groupEl.querySelector('.nhsuk-hint')
    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveAttribute('id', expect.stringMatching(/^.{11}$/))
    expect(inputEl).toHaveAttribute('id', expect.stringContaining('input'))
    expect(hintEl).toHaveAttribute('id', `${inputEl.id}--hint`)
    expect(inputEl).toHaveAttribute('aria-describedby', `${inputEl.id}--hint`)
  })

  it('passes correct props for hint (custom id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'> hint="This is a test hint" id="testID">
        {(props) => <input {...props} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const [groupEl] = modules
    const hintEl = groupEl.querySelector('.nhsuk-hint')
    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveAttribute('id', 'testID')
    expect(hintEl).toHaveAttribute('id', 'testID--hint')
    expect(inputEl).toHaveAttribute('aria-describedby', 'testID--hint')
  })

  it('passes correct props for label (generated id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'> label="This is a test label">
        {(props) => <input {...props} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const [groupEl] = modules
    const labelEl = groupEl.querySelector('.nhsuk-label')
    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveAttribute('id', expect.stringMatching(/^.{11}$/))
    expect(inputEl).toHaveAttribute('id', expect.stringContaining('input'))
    expect(labelEl).toHaveAttribute('id', `${inputEl.id}--label`)
    expect(labelEl).toHaveAttribute('for', inputEl.id)
  })

  it('passes correct props for label (custom id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'>
        label="This is a test label"
        labelProps={{ title: 'TestTitle' }}
        id="testID"
      >
        {(props) => <input {...props} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const [groupEl] = modules
    const labelEl = groupEl.querySelector('.nhsuk-label')
    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveAttribute('id', 'testID')
    expect(labelEl).toHaveAttribute('id', 'testID--label')
    expect(labelEl).toHaveAttribute('for', 'testID')
    expect(labelEl).toHaveAttribute('title', 'TestTitle')
    expect(labelEl).toHaveTextContent('This is a test label')
  })

  it('passes correct props for error (generated id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'>
        error="This is a test error"
        errorProps={{ title: 'TestTitle' }}
      >
        {(props) => <input {...props} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const [groupEl] = modules
    const errorMessageEl = groupEl.querySelector('.nhsuk-error-message')
    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveAttribute('id', expect.stringMatching(/^.{11}$/))
    expect(inputEl).toHaveAttribute('id', expect.stringContaining('input'))
    expect(inputEl).toHaveAttribute('aria-describedby', `${inputEl.id}--error-message`)
    expect(groupEl).toHaveClass('nhsuk-form-group--error')
    expect(errorMessageEl).toHaveAttribute('id', `${inputEl.id}--error-message`)
    expect(errorMessageEl).toHaveAttribute('title', 'TestTitle')
    expect(errorMessageEl).toHaveTextContent('Error: This is a test error')
  })

  it('passes correct props for error (custom id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'>
        error="This is a test error"
        errorProps={{ title: 'TestTitle' }}
        id="testID"
      >
        {(props) => <input {...props} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const [groupEl] = modules
    const errorMessageEl = groupEl.querySelector('.nhsuk-error-message')
    const inputEl = screen.getByRole('textbox')

    expect(inputEl).toHaveAttribute('id', 'testID')
    expect(inputEl).toHaveAttribute('aria-describedby', 'testID--error-message')
    expect(groupEl).toHaveClass('nhsuk-form-group--error')
    expect(errorMessageEl).toHaveAttribute('id', 'testID--error-message')
    expect(errorMessageEl).toHaveAttribute('title', 'TestTitle')
    expect(errorMessageEl).toHaveTextContent('Error: This is a test error')
  })

  describe('applies the correct classes when errored', () => {
    it('string component', async () => {
      const { modules } = await renderClient(
        <FormGroup<TextInputProps, 'input'> error="Oh no there's an error!">
          {({ error, ...rest }) => <input {...rest} />}
        </FormGroup>,
        { className: 'nhsuk-form-group' }
      )

      const [groupEl] = modules
      const errorMessageEl = groupEl.querySelector('.nhsuk-error-message')

      expect(groupEl).toHaveClass('nhsuk-form-group--error')
      expect(errorMessageEl).toHaveTextContent("Error: Oh no there's an error!")
    })
  })

  it('should produce an accessible component', async () => {
    const { container } = await renderClient(
      <main>
        <FormGroup<TextInputProps, 'input'>
          error="This is an error"
          hint="This is a hint"
          label="Form Label"
        >
          {({ error, ...rest }) => <input {...rest} />}
        </FormGroup>
      </main>,
      { className: 'nhsuk-form-group' }
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should add hint ID and error ID to the aria-describedby of the input', async () => {
    await renderClient(
      <FormGroup<TextInputProps, 'input'>
        id="error-and-hint"
        error="This is an error"
        hint="This is a hint"
      >
        {({ error, ...rest }) => <input {...rest} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const inputEl = screen.getByRole('textbox')
    expect(inputEl).toHaveAttribute(
      'aria-describedby',
      'error-and-hint--hint error-and-hint--error-message'
    )
  })

  it('should append hint ID and error ID to existing aria-describedby of the input', async () => {
    await renderClient(
      <>
        <p id="guidance">Example guidance</p>
        <FormGroup<TextInputProps, 'input'>
          id="error-and-hint"
          aria-describedby="guidance"
          error="This is an error"
          hint="This is a hint"
        >
          {({ error, ...rest }) => <input {...rest} />}
        </FormGroup>
      </>,
      { className: 'nhsuk-form-group' }
    )

    const inputEl = screen.getByRole('textbox')
    expect(inputEl).toHaveAttribute(
      'aria-describedby',
      'guidance error-and-hint--hint error-and-hint--error-message'
    )
  })

  it('should append custom hint ID and custom error ID to existing aria-describedby of the input', async () => {
    await renderClient(
      <>
        <p id="guidance">Example guidance</p>
        <FormGroup<TextInputProps, 'input'>
          id="error-and-hint"
          aria-describedby="guidance"
          error="This is an error"
          errorProps={{ id: 'custom-error' }}
          hint="This is a hint"
          hintProps={{ id: 'custom-hint' }}
        >
          {({ error, ...rest }) => <input {...rest} />}
        </FormGroup>
      </>,
      { className: 'nhsuk-form-group' }
    )

    const inputEl = screen.getByRole('textbox')
    expect(inputEl).toHaveAttribute('aria-describedby', 'guidance custom-hint custom-error')
  })

  it('should not append duplicate IDs to existing aria-describedby of the input', async () => {
    await renderClient(
      <FormGroup<TextInputProps, 'input'>
        id="error-and-hint"
        aria-describedby="error-and-hint--hint"
        error="This is an error"
        hint="This is a hint"
      >
        {({ error, ...rest }) => <input {...rest} />}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const inputEl = screen.getByRole('textbox')
    expect(inputEl).toHaveAttribute(
      'aria-describedby',
      'error-and-hint--hint error-and-hint--error-message'
    )
  })

  it('should have no aria-describedby when there is no hint or label', async () => {
    await renderClient(
      <FormGroup<TextInputProps, 'input'>>{({ error, ...rest }) => <input {...rest} />}</FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const inputEl = screen.getByRole('textbox')
    expect(inputEl).not.toHaveAttribute('aria-describedby')
  })
})
