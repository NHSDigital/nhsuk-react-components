import { screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'

import { Radios } from '..'

describe('Radios', () => {
  it('matches snapshot', async () => {
    const { container } = await renderClient(
      <Radios
        legend="Have you changed your name?"
        legendProps={{ size: 'l' }}
        hint="This includes changing your last name or spelling your name differently"
        id="example"
        name="example"
      >
        <Radios.Item id="example-1" value="yes">
          Yes
        </Radios.Item>
        <Radios.Item id="example-2" value="no">
          No
        </Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with HTML in props', async () => {
    const { container } = await renderClient(
      <Radios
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
        id="example"
        name="example"
      >
        <Radios.Item id="example-1" value="yes">
          Yes
        </Radios.Item>
        <Radios.Item id="example-2" value="no">
          No
        </Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot (via server)', async () => {
    const { container, element } = renderServer(
      <Radios
        legend="Have you changed your name?"
        legendProps={{ size: 'l' }}
        hint="This includes changing your last name or spelling your name differently"
        id="example"
        name="example"
      >
        <Radios.Item id="example-1" value="yes">
          Yes
        </Radios.Item>
        <Radios.Item id="example-2" value="no">
          No
        </Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      moduleName: 'nhsuk-radios',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('forwards refs', async () => {
    const groupRef = createRef<HTMLDivElement>()
    const moduleRef = createRef<HTMLDivElement>()
    const fieldRef = createRef<HTMLInputElement>()

    const { modules } = await renderClient(
      <Radios formGroupProps={{ ref: groupRef }} ref={moduleRef}>
        <Radios.Item ref={fieldRef}>Yes</Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    const [moduleEl] = modules
    const groupEl = moduleEl.closest('.nhsuk-form-group')
    const inputEl = screen.getByRole('radio')

    expect(groupRef.current).toBe(groupEl)
    expect(groupRef.current).toHaveClass('nhsuk-form-group')

    expect(moduleRef.current).toBe(moduleEl)
    expect(moduleRef.current).toHaveClass('nhsuk-radios')

    expect(fieldRef.current).toBe(inputEl)
    expect(fieldRef.current).toHaveClass('nhsuk-radios__input')
  })

  it('sets fieldset aria-describedby attribute with hint', async () => {
    await renderClient(
      <Radios
        legend="Have you changed your name?"
        legendProps={{ size: 'l' }}
        hint="This includes changing your last name or spelling your name differently"
        id="example"
        name="example"
      >
        <Radios.Item value="yes">Yes</Radios.Item>
        <Radios.Item value="no">No</Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute('aria-describedby', 'example--hint')
  })

  it('sets fieldset aria-describedby attribute with error message and hint', async () => {
    await renderClient(
      <Radios
        legend="Have you changed your name?"
        legendProps={{ size: 'l' }}
        hint="This includes changing your last name or spelling your name differently"
        error="Select yes if you have changed your name"
        id="example"
        name="example"
      >
        <Radios.Item value="yes">Yes</Radios.Item>
        <Radios.Item value="no">No</Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute('aria-describedby', 'example--hint example--error-message')
  })

  it('appends existing fieldset aria-describedby attribute with error message and hint', async () => {
    await renderClient(
      <>
        <p id="guidance">Example guidance</p>
        <Radios
          legend="Have you changed your name?"
          legendProps={{ size: 'l' }}
          fieldsetProps={{ 'aria-describedby': 'guidance' }}
          hint="This includes changing your last name or spelling your name differently"
          error="Select yes if you have changed your name"
          id="example"
          name="example"
        >
          <Radios.Item value="yes">Yes</Radios.Item>
          <Radios.Item value="no">No</Radios.Item>
        </Radios>
      </>,
      { moduleName: 'nhsuk-radios' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute(
      'aria-describedby',
      'guidance example--hint example--error-message'
    )
  })

  it('sets input aria-describedby attribute with hint', async () => {
    await renderClient(
      <Radios
        legend="Do you have a mobile phone with signal?"
        legendProps={{ size: 'l' }}
        id="example"
        name="example"
      >
        <Radios.Item value="yes" hint="We will text you a 6 digit security code">
          Yes, I have a mobile phone with signal
        </Radios.Item>
        <Radios.Item value="no" hint="We will call you to give you a 6 digit security code">
          No, I want to use my landline
        </Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).not.toHaveAttribute('aria-describedby')

    const inputEls = screen.getAllByRole('radio')
    expect(inputEls[0]).toHaveAttribute('aria-describedby', 'example-1--hint')
    expect(inputEls[1]).toHaveAttribute('aria-describedby', 'example-2--hint')
  })

  it('appends existing input aria-describedby attribute with hint', async () => {
    await renderClient(
      <>
        <p id="guidance">Example guidance</p>
        <Radios
          legend="Do you have a mobile phone with signal?"
          legendProps={{ size: 'l' }}
          id="example"
          name="example"
        >
          <Radios.Item
            value="yes"
            aria-describedby="guidance"
            hint="We will text you a 6 digit security code"
          >
            Yes, I have a mobile phone with signal
          </Radios.Item>
          <Radios.Item value="no" hint="We will call you to give you a 6 digit security code">
            No, I want to use my landline
          </Radios.Item>
        </Radios>
      </>,
      { moduleName: 'nhsuk-radios' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).not.toHaveAttribute('aria-describedby')

    const inputEls = screen.getAllByRole('radio')
    expect(inputEls[0]).toHaveAttribute('aria-describedby', 'guidance example-1--hint')
    expect(inputEls[1]).toHaveAttribute('aria-describedby', 'example-2--hint')
  })

  it('does not render the conditional content if not checked', async () => {
    await renderClient(
      <Radios id="example" name="example">
        <Radios.Item value="yes" conditional={<p className="conditional-test">Test</p>}>
          Yes
        </Radios.Item>
        <Radios.Item value="no">No</Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    const conditionalElement = screen.getByText('Test')
    expect(conditionalElement.parentElement).toHaveClass('nhsuk-radios__conditional--hidden')
  })

  it('renders the conditional content if checked', async () => {
    await renderClient(
      <Radios id="example" name="example">
        <Radios.Item value="yes" conditional={<p className="conditional-test">Test</p>} checked>
          Yes
        </Radios.Item>
        <Radios.Item value="no">No</Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    const conditionalElement = screen.getByText('Test')
    expect(conditionalElement).toHaveClass('conditional-test')
  })
})
