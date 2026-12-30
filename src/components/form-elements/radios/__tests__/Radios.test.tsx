import { screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'

import { Radios } from '..'

describe('Radios', () => {
  it('does not repeat a hint already referenced before another description', async () => {
    await renderClient(
      <Radios name="example">
        <span id="extra">Shared guidance</span>
        <Radios.Item
          value="a"
          aria-describedby="item-hint extra"
          hint="First hint"
          hintProps={{ id: 'item-hint' }}
        >
          First
        </Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )
    const input = screen.getByRole('radio', { name: 'First' })
    expect(input).toHaveAttribute('aria-describedby', 'item-hint extra')
    expect(input).toHaveAccessibleDescription('First hint Shared guidance')
  })

  it('keeps the item hint alongside an external description', async () => {
    await renderClient(
      <Radios name="example">
        <span id="extra">Shared guidance</span>
        <Radios.Item value="a" aria-describedby="extra" hint="First hint">
          First
        </Radios.Item>
        <Radios.Item value="b" hint="Second hint" hintProps={{ id: 'custom-hint' }}>
          Second
        </Radios.Item>
        <Radios.Item value="c" aria-describedby="extra">
          Third
        </Radios.Item>
      </Radios>,
      { moduleName: 'nhsuk-radios' }
    )

    expect(screen.getByRole('radio', { name: 'First' })).toHaveAccessibleDescription(
      'Shared guidance First hint'
    )
    expect(screen.getByRole('radio', { name: 'Second' })).toHaveAccessibleDescription('Second hint')
    expect(screen.getByRole('radio', { name: 'Third' })).toHaveAccessibleDescription(
      'Shared guidance'
    )
  })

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
