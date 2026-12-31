import { screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'

import { CharacterCount } from '..'

describe('Character Count', () => {
  it('matches snapshot', async () => {
    const { container } = await renderClient(
      <CharacterCount
        label="Can you provide more detail?"
        labelProps={{ isPageHeading: true, size: 'l' }}
        hint="Do not include personal information like your name, date of birth or NHS number"
        id="more-detail"
        name="more-detail"
        maxLength={200}
        rows={5}
      />,
      { moduleName: 'nhsuk-character-count' }
    )

    expect(container).toMatchSnapshot()
  })

  it('matches snapshot (via server)', async () => {
    const { container, element } = renderServer(
      <CharacterCount
        label="Can you provide more detail?"
        labelProps={{ isPageHeading: true, size: 'l' }}
        hint="Do not include personal information like your name, date of birth or NHS number"
        id="more-detail"
        name="more-detail"
        maxLength={200}
        rows={5}
      />,
      { moduleName: 'nhsuk-character-count' }
    )

    expect(container).toMatchSnapshot('server')

    await renderClient(element, {
      moduleName: 'nhsuk-character-count',
      hydrate: true,
      container
    })

    expect(container).toMatchSnapshot('client')
  })

  it('forwards refs', async () => {
    const groupRef = createRef<HTMLDivElement>()
    const fieldRef = createRef<HTMLTextAreaElement>()

    const { modules } = await renderClient(
      <CharacterCount formGroupProps={{ ref: groupRef }} ref={fieldRef} maxLength={200} />,
      { moduleName: 'nhsuk-character-count' }
    )

    const [groupEl] = modules
    const textareaEl = screen.getByRole('textbox')

    expect(groupRef.current).toBe(groupEl)
    expect(groupRef.current).toHaveClass('nhsuk-form-group', 'nhsuk-character-count')

    expect(fieldRef.current).toBe(textareaEl)
    expect(fieldRef.current).toHaveClass('nhsuk-textarea')
  })

  it('sets data-maxlength attribute when counting characters', async () => {
    const { modules } = await renderClient(
      <CharacterCount
        label="Can you provide more detail?"
        labelProps={{ isPageHeading: true, size: 'l' }}
        hint="Do not include personal information like your name, date of birth or NHS number"
        id="more-detail"
        name="more-detail"
        maxLength={200}
        rows={5}
      />,
      { moduleName: 'nhsuk-character-count' }
    )

    const [characterCountEl] = modules

    expect(characterCountEl).toHaveAttribute('data-maxlength', '200')
    expect(characterCountEl).not.toHaveAttribute('data-maxwords')
    expect(characterCountEl).not.toHaveAttribute('data-threshold')
  })

  it('sets data-maxwords attribute when counting words', async () => {
    const { modules } = await renderClient(
      <CharacterCount
        label="Can you provide more detail?"
        labelProps={{ isPageHeading: true, size: 'l' }}
        hint="Do not include personal information like your name, date of birth or NHS number"
        id="more-detail"
        name="more-detail"
        maxWords={200}
        rows={5}
      />,
      { moduleName: 'nhsuk-character-count' }
    )

    const [characterCountEl] = modules

    expect(characterCountEl).not.toHaveAttribute('data-maxlength')
    expect(characterCountEl).toHaveAttribute('data-maxwords', '200')
    expect(characterCountEl).not.toHaveAttribute('data-threshold')
  })

  it('sets data-threshold attribute when threshold is specified', async () => {
    const { modules } = await renderClient(
      <CharacterCount
        label="Can you provide more detail?"
        labelProps={{ isPageHeading: true, size: 'l' }}
        hint="Do not include personal information like your name, date of birth or NHS number"
        id="more-detail"
        name="more-detail"
        maxLength={200}
        threshold={50}
        rows={5}
      />,
      { moduleName: 'nhsuk-character-count' }
    )

    const [characterCountEl] = modules

    expect(characterCountEl).toHaveAttribute('data-maxlength', '200')
    expect(characterCountEl).not.toHaveAttribute('data-maxwords')
    expect(characterCountEl).toHaveAttribute('data-threshold', '50')
  })

  it('sets textarea aria-describedby attribute', async () => {
    await renderClient(
      <CharacterCount
        label="Can you provide more detail?"
        labelProps={{ isPageHeading: true, size: 'l' }}
        id="more-detail"
        name="more-detail"
        maxLength={200}
        rows={5}
      />,
      { moduleName: 'nhsuk-character-count' }
    )

    const textareaEl = screen.getByRole('textbox')

    expect(textareaEl).toHaveAttribute('aria-describedby', 'more-detail-info')
  })

  it('sets textarea aria-describedby attribute with hint', async () => {
    await renderClient(
      <CharacterCount
        label="Can you provide more detail?"
        labelProps={{ isPageHeading: true, size: 'l' }}
        hint="Do not include personal information like your name, date of birth or NHS number"
        id="more-detail"
        name="more-detail"
        maxLength={200}
        rows={5}
      />,
      { moduleName: 'nhsuk-character-count' }
    )

    const textareaEl = screen.getByRole('textbox')

    expect(textareaEl).toHaveAttribute('aria-describedby', 'more-detail-info more-detail--hint')
  })

  it('sets textarea aria-describedby attribute with error message and hint', async () => {
    await renderClient(
      <CharacterCount
        label="Can you provide more detail?"
        labelProps={{ isPageHeading: true, size: 'l' }}
        hint="Do not include personal information like your name, date of birth or NHS number"
        error="Details provided must be 200 characters or less"
        id="more-detail"
        name="more-detail"
        maxLength={200}
        rows={5}
      />,
      { moduleName: 'nhsuk-character-count' }
    )

    const textareaEl = screen.getByRole('textbox')

    expect(textareaEl).toHaveAttribute(
      'aria-describedby',
      'more-detail-info more-detail--hint more-detail--error-message'
    )
  })

  it('appends existing textarea aria-describedby attribute with error message and hint', async () => {
    await renderClient(
      <>
        <p id="guidance">Example guidance</p>
        <CharacterCount
          label="Can you provide more detail?"
          labelProps={{ isPageHeading: true, size: 'l' }}
          hint="Do not include personal information like your name, date of birth or NHS number"
          error="Details provided must be 200 characters or less"
          id="more-detail"
          name="more-detail"
          maxLength={200}
          rows={5}
          aria-describedby="guidance"
        />
      </>,
      { moduleName: 'nhsuk-character-count' }
    )

    const textareaEl = screen.getByRole('textbox')

    expect(textareaEl).toHaveAttribute(
      'aria-describedby',
      'more-detail-info guidance more-detail--hint more-detail--error-message'
    )
  })
})
