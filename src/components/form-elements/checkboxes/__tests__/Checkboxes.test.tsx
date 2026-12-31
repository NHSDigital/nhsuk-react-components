import { screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'

import { Checkboxes } from '..'

describe('Checkboxes', () => {
  it('matches snapshot', async () => {
    const { container } = await renderClient(
      <Checkboxes
        legend="How do you want to be contacted about this?"
        legendProps={{ size: 'l' }}
        hint="Select all options that are relevant to you"
        id="example"
        name="example"
      >
        <Checkboxes.Item value="email">Email</Checkboxes.Item>
        <Checkboxes.Item value="phone">Phone</Checkboxes.Item>
        <Checkboxes.Item value="text">Text message</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with error message', async () => {
    const { container } = await renderClient(
      <Checkboxes
        legend="How do you want to be contacted about this?"
        legendProps={{ size: 'l' }}
        hint="Select all options that are relevant to you"
        error="Example error"
        id="example"
        name="example"
      >
        <Checkboxes.Item value="email">Email</Checkboxes.Item>
        <Checkboxes.Item value="phone">Phone</Checkboxes.Item>
        <Checkboxes.Item value="text">Text message</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with HTML in props', async () => {
    const { container } = await renderClient(
      <Checkboxes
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
        <Checkboxes.Item
          value="animal"
          hint={
            <>
              Item hint text <em>with HTML</em>
            </>
          }
        >
          Waste from animal carcasses
        </Checkboxes.Item>
        <Checkboxes.Item value="email">Email</Checkboxes.Item>
        <Checkboxes.Item value="phone">Phone</Checkboxes.Item>
        <Checkboxes.Item value="text">Text message</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with an exclusive checkbox', async () => {
    const { container } = await renderClient(
      <Checkboxes
        legend="How do you want to be contacted about this?"
        legendProps={{ size: 'l' }}
        hint="Select all options that are relevant to you"
        id="example"
        name="example"
      >
        <Checkboxes.Item value="email">Email</Checkboxes.Item>
        <Checkboxes.Item value="phone">Phone</Checkboxes.Item>
        <Checkboxes.Item value="text">Text message</Checkboxes.Item>
        <Checkboxes.Divider />
        <Checkboxes.Item value="none" exclusive>
          None
        </Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot with an exclusive checkbox and named groups', async () => {
    const { container } = await renderClient(
      <Checkboxes
        legend="How do you want to be contacted about this?"
        legendProps={{ size: 'l' }}
        hint="Select all options that are relevant to you"
        id="example"
        name="example"
      >
        <Checkboxes.Item value="email" exclusiveGroup="communication-preferences">
          Email
        </Checkboxes.Item>
        <Checkboxes.Item value="phone" exclusiveGroup="communication-preferences">
          Phone
        </Checkboxes.Item>
        <Checkboxes.Item value="text" exclusiveGroup="communication-preferences">
          Text message
        </Checkboxes.Item>
        <Checkboxes.Divider />
        <Checkboxes.Item value="none" exclusiveGroup="communication-preferences" exclusive>
          None of the above
        </Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot (via server)', async () => {
    const { container, element } = renderServer(
      <Checkboxes
        legend="How do you want to be contacted about this?"
        legendProps={{ size: 'l' }}
        hint="Select all options that are relevant to you"
        id="example"
        name="example"
      >
        <Checkboxes.Item value="email">Email</Checkboxes.Item>
        <Checkboxes.Item value="phone">Phone</Checkboxes.Item>
        <Checkboxes.Item value="text">Text message</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      moduleName: 'nhsuk-checkboxes',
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
      <Checkboxes formGroupProps={{ ref: groupRef }} ref={moduleRef}>
        <Checkboxes.Item ref={fieldRef}>Yes</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const [moduleEl] = modules
    const groupEl = moduleEl.closest('.nhsuk-form-group')
    const inputEl = screen.getByRole('checkbox')

    expect(groupRef.current).toBe(groupEl)
    expect(groupRef.current).toHaveClass('nhsuk-form-group')

    expect(moduleRef.current).toBe(moduleEl)
    expect(moduleRef.current).toHaveClass('nhsuk-checkboxes')

    expect(fieldRef.current).toBe(inputEl)
    expect(fieldRef.current).toHaveClass('nhsuk-checkboxes__input')
  })

  it('sets fieldset aria-describedby attribute with hint', async () => {
    await renderClient(
      <Checkboxes
        legend="What medical conditions do you have?"
        legendProps={{ size: 'l' }}
        hint="Select all options that are relevant to you"
        id="example"
        name="example"
      >
        <Checkboxes.Item value="alzheimers">Alzheimer's disease or dementia</Checkboxes.Item>
        <Checkboxes.Item value="asthma">Asthma</Checkboxes.Item>
        <Checkboxes.Item value="cancer">Cancer</Checkboxes.Item>
        <Checkboxes.Item value="diabetes">Diabetes</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute('aria-describedby', 'example--hint')
  })

  it('sets fieldset aria-describedby attribute with error message and hint', async () => {
    await renderClient(
      <Checkboxes
        legend="What medical conditions do you have?"
        legendProps={{ size: 'l' }}
        hint="Select all options that are relevant to you"
        error="Select what medical conditions you have"
        id="example"
        name="example"
      >
        <Checkboxes.Item value="alzheimers">Alzheimer's disease or dementia</Checkboxes.Item>
        <Checkboxes.Item value="asthma">Asthma</Checkboxes.Item>
        <Checkboxes.Item value="cancer">Cancer</Checkboxes.Item>
        <Checkboxes.Item value="diabetes">Diabetes</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute('aria-describedby', 'example--hint example--error-message')
  })

  it('appends existing fieldset aria-describedby attribute with error message and hint', async () => {
    await renderClient(
      <>
        <p id="guidance">Example guidance</p>
        <Checkboxes
          legend="What medical conditions do you have?"
          legendProps={{ size: 'l' }}
          fieldsetProps={{ 'aria-describedby': 'guidance' }}
          hint="Select all options that are relevant to you"
          error="Select what medical conditions you have"
          id="example"
          name="example"
        >
          <Checkboxes.Item value="alzheimers">Alzheimer's disease or dementia</Checkboxes.Item>
          <Checkboxes.Item value="asthma">Asthma</Checkboxes.Item>
          <Checkboxes.Item value="cancer">Cancer</Checkboxes.Item>
          <Checkboxes.Item value="diabetes">Diabetes</Checkboxes.Item>
        </Checkboxes>
      </>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).toHaveAttribute(
      'aria-describedby',
      'guidance example--hint example--error-message'
    )
  })

  it('sets input aria-describedby attribute with hint', async () => {
    await renderClient(
      <Checkboxes
        legend="What medical conditions do you have?"
        legendProps={{ size: 'l' }}
        id="example"
        name="example"
      >
        <Checkboxes.Item value="alzheimers">Alzheimer's disease or dementia</Checkboxes.Item>
        <Checkboxes.Item value="asthma">Asthma</Checkboxes.Item>
        <Checkboxes.Item value="cancer">Cancer</Checkboxes.Item>
        <Checkboxes.Item value="diabetes" hint="including type 1, type 2, and gestational diabetes">
          Diabetes
        </Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).not.toHaveAttribute('aria-describedby')

    const inputEls = screen.getAllByRole('checkbox')
    expect(inputEls[0]).not.toHaveAttribute('aria-describedby')
    expect(inputEls[1]).not.toHaveAttribute('aria-describedby')
    expect(inputEls[2]).not.toHaveAttribute('aria-describedby')
    expect(inputEls[3]).toHaveAttribute('aria-describedby', 'example-4--hint')
  })

  it('appends existing input aria-describedby attribute with hint', async () => {
    await renderClient(
      <>
        <p id="guidance">Example guidance</p>
        <Checkboxes
          legend="What medical conditions do you have?"
          legendProps={{ size: 'l' }}
          id="example"
          name="example"
        >
          <Checkboxes.Item value="alzheimers">Alzheimer's disease or dementia</Checkboxes.Item>
          <Checkboxes.Item value="asthma">Asthma</Checkboxes.Item>
          <Checkboxes.Item value="cancer">Cancer</Checkboxes.Item>
          <Checkboxes.Item
            value="diabetes"
            aria-describedby="guidance"
            hint="including type 1, type 2, and gestational diabetes"
          >
            Diabetes
          </Checkboxes.Item>
        </Checkboxes>
      </>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const fieldsetEl = screen.getByRole('group')
    expect(fieldsetEl).not.toHaveAttribute('aria-describedby')

    const inputEls = screen.getAllByRole('checkbox')
    expect(inputEls[0]).not.toHaveAttribute('aria-describedby')
    expect(inputEls[1]).not.toHaveAttribute('aria-describedby')
    expect(inputEls[2]).not.toHaveAttribute('aria-describedby')
    expect(inputEls[3]).toHaveAttribute('aria-describedby', 'guidance example-4--hint')
  })

  it('does not render the conditional content if not checked', async () => {
    await renderClient(
      <Checkboxes id="example" name="example">
        <Checkboxes.Item value="email" conditional={<p className="conditional-test">Test</p>}>
          Email
        </Checkboxes.Item>
        <Checkboxes.Item value="phone">Phone</Checkboxes.Item>
        <Checkboxes.Item value="text">Text message</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const conditionalElement = screen.getByText('Test')
    expect(conditionalElement.parentElement).toHaveClass('nhsuk-checkboxes__conditional--hidden')
  })

  it('renders the conditional content if checked', async () => {
    await renderClient(
      <Checkboxes id="example" name="example">
        <Checkboxes.Item
          value="email"
          conditional={<p className="conditional-test">Test</p>}
          checked
        >
          Email
        </Checkboxes.Item>
        <Checkboxes.Item value="phone">Phone</Checkboxes.Item>
        <Checkboxes.Item value="text">Text message</Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const conditionalElement = screen.getByText('Test')
    expect(conditionalElement).toHaveClass('conditional-test')
  })

  it('sets attribute `data-checkbox-exclusive` when items are exclusive', async () => {
    await renderClient(
      <Checkboxes id="example" name="example">
        <Checkboxes.Item value="text">Text message</Checkboxes.Item>
        <Checkboxes.Divider />
        <Checkboxes.Item value="none" exclusive>
          None of the above
        </Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const inputEl1 = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Text message' })
    const inputEl2 = screen.getByRole<HTMLInputElement>('checkbox', { name: 'None of the above' })

    expect(inputEl1).not.toHaveAttribute('data-checkbox-exclusive')
    expect(inputEl2).toHaveAttribute('data-checkbox-exclusive', 'true')
  })

  it('sets attribute `data-checkbox-exclusive-group` when items have exclusive groups', async () => {
    await renderClient(
      <Checkboxes id="example" name="example">
        <Checkboxes.Item value="text" exclusiveGroup="communication-preferences">
          Text message
        </Checkboxes.Item>
        <Checkboxes.Divider />
        <Checkboxes.Item value="none" exclusiveGroup="communication-preferences" exclusive>
          None of the above
        </Checkboxes.Item>
      </Checkboxes>,
      { moduleName: 'nhsuk-checkboxes' }
    )

    const inputEl1 = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Text message' })
    const inputEl2 = screen.getByRole<HTMLInputElement>('checkbox', { name: 'None of the above' })

    expect(inputEl1).not.toHaveAttribute('data-checkbox-exclusive')
    expect(inputEl1).toHaveAttribute('data-checkbox-exclusive-group', 'communication-preferences')
    expect(inputEl2).toHaveAttribute('data-checkbox-exclusive', 'true')
    expect(inputEl2).toHaveAttribute('data-checkbox-exclusive-group', 'communication-preferences')
  })
})
