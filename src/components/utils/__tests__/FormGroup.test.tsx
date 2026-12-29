import { screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'

import { type TextInputProps } from '#components/form-elements'
import { renderClient, renderServer } from '#util/components'
import { type FormElementRenderProps } from '#util/types/FormTypes'

import { FormGroup } from '..'

expect.extend(toHaveNoViolations)

describe('FormGroup', () => {
  let renderProps: FormElementRenderProps<TextInputProps, 'input'> | undefined

  beforeEach(() => {
    renderProps = undefined
  })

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
        {(props) => <input {...props} />}
        {(props) => <button aria-controls={props.id} />}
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
        {(props) => <input {...props} />}
        {(props) => <button aria-controls={props.id} />}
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
      <FormGroup<TextInputProps, 'input'>>
        {(props) => {
          renderProps = props
          return <input {...props} />
        }}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(renderProps?.id).toHaveLength(11)
    expect(renderProps?.id).toContain('input')
  })

  it('allows passing of custom IDs', async () => {
    await renderClient(
      <FormGroup<TextInputProps, 'input'> id="TestID2ElectricBoogaloo">
        {(props) => {
          renderProps = props
          return <input {...props} />
        }}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(renderProps?.id).toBe('TestID2ElectricBoogaloo')
  })

  it('passes correct props for hint (generated id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'> hint="This is a test hint">
        {(props) => {
          renderProps = props
          return <input {...props} />
        }}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(renderProps?.id).toHaveLength(11)
    expect(renderProps?.id).toContain('input')

    const [groupEl] = modules
    const hintEl = groupEl.querySelector('.nhsuk-hint')
    const inputEl = screen.getByRole('textbox')

    expect(hintEl).toHaveAttribute('id', `${renderProps?.id}--hint`)
    expect(inputEl).toHaveAttribute('aria-describedby', `${renderProps?.id}--hint`)
  })

  it('passes correct props for hint (custom id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'> hint="This is a test hint" id="testID">
        {(props) => {
          renderProps = props
          return <input {...props} />
        }}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(renderProps?.id).toBe('testID')

    const [groupEl] = modules
    const hintEl = groupEl.querySelector('.nhsuk-hint')
    const inputEl = screen.getByRole('textbox')

    expect(hintEl).toHaveAttribute('id', 'testID--hint')
    expect(inputEl).toHaveAttribute('aria-describedby', 'testID--hint')
  })

  it('passes correct props for label (generated id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'> label="This is a test label">
        {(props) => {
          renderProps = props
          return <input {...props} />
        }}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(renderProps?.id).toHaveLength(11)
    expect(renderProps?.id).toContain('input')

    const [groupEl] = modules
    const labelEl = groupEl.querySelector('.nhsuk-label')

    expect(labelEl).toHaveAttribute('id', `${renderProps?.id}--label`)
    expect(labelEl).toHaveAttribute('for', renderProps?.id)
  })

  it('passes correct props for label (custom id)', async () => {
    const { modules } = await renderClient(
      <FormGroup<TextInputProps, 'input'>
        label="This is a test label"
        labelProps={{ title: 'TestTitle' }}
        id="testID"
      >
        {(props) => {
          renderProps = props
          return <input {...props} />
        }}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(renderProps?.id).toBe('testID')

    const [groupEl] = modules
    const labelEl = groupEl.querySelector('.nhsuk-label')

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
        {(props) => {
          renderProps = props
          return <input {...props} />
        }}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(renderProps?.id).toHaveLength(11)
    expect(renderProps?.id).toContain('input')
    expect(renderProps?.['aria-describedby']).toBe(`${renderProps?.id}--error-message`)

    const [groupEl] = modules
    const errorMessageEl = groupEl.querySelector('.nhsuk-error-message')

    expect(groupEl).toHaveClass('nhsuk-form-group--error')
    expect(errorMessageEl).toHaveAttribute('id', `${renderProps?.id}--error-message`)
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
        {(props) => {
          renderProps = props
          return <input {...props} />
        }}
      </FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    expect(renderProps?.id).toBe('testID')
    expect(renderProps?.['aria-describedby']).toBe(`testID--error-message`)

    const [groupEl] = modules
    const errorMessageEl = groupEl.querySelector('.nhsuk-error-message')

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

  it('should have no aria-describedby when there is no hint or label', async () => {
    await renderClient(
      <FormGroup<TextInputProps, 'input'>>{({ error, ...rest }) => <input {...rest} />}</FormGroup>,
      { className: 'nhsuk-form-group' }
    )

    const inputEl = screen.getByRole('textbox')
    expect(inputEl).not.toHaveAttribute('aria-describedby')
  })
})
