import { withOverrides } from '..'

describe('withOverrides', () => {
  it('overrides properties', () => {
    const $input = document.createElement('input')

    const $proxy = withOverrides($input, {
      value: { day: '1' }
    })

    expect($input).toHaveProperty('value', '')
    expect($proxy).toHaveProperty('value', { day: '1' })
  })

  it('preserves prototype getters and methods', () => {
    const $input = document.createElement('input')

    $input.name = 'example'
    $input.setAttribute('value', 'original')

    const $proxy = withOverrides($input, {
      value: 'override'
    })

    expect($proxy).toBeInstanceOf(HTMLInputElement)
    expect($proxy).toHaveAttribute('name', 'example')
    expect($proxy).toHaveProperty('name', 'example')
    expect($proxy).toHaveAttribute('value', 'original')
    expect($proxy).toHaveProperty('value', 'override')
  })
})
