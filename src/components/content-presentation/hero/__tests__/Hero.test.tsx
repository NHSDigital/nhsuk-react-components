import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient } from '#util/components'

import { Hero } from '..'

describe('Hero', () => {
  it('matches snapshot', async () => {
    const { container, modules } = await renderClient(<Hero />, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules

    expect(heroEl).not.toHaveClass('nhsuk-hero--image')
    expect(container).toMatchSnapshot('Hero')
  })

  it('forwards refs', async () => {
    const ref = createRef<HTMLElement>()

    const { modules } = await renderClient(<Hero ref={ref} />, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules

    expect(ref.current).toBe(heroEl)
    expect(ref.current).toHaveClass('nhsuk-hero')
  })

  it('adds correct attributes when imageSrc is provided', async () => {
    const { container, modules } = await renderClient(<Hero imageSrc="image.png" />, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules

    expect(heroEl).toHaveClass('nhsuk-hero--image')
    expect(heroEl).toHaveStyle('background-image: url(image.png);')

    expect(container.querySelector('.nhsuk-hero__overlay')).toBeTruthy()
  })

  it('adds correct attributes when imageSrc and children are provided', async () => {
    const { container, modules } = await renderClient(<Hero imageSrc="image.png">Children</Hero>, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules

    expect(heroEl).toHaveClass('nhsuk-hero--image', 'nhsuk-hero--image-description')
    expect(heroEl).toHaveStyle('background-image: url(image.png);')

    expect(container.querySelector('.nhsuk-hero__overlay')).toBeTruthy()
  })

  it('renders HeroContent when there are children', () => {
    const { container } = render(<Hero>Children</Hero>)

    expect(container.querySelector('.nhsuk-width-container')).toBeTruthy()
    expect(container.querySelector('.nhsuk-width-container.nhsuk-hero--border')).toBeFalsy()
    expect(container.querySelector('.nhsuk-hero__arrow')).toBeFalsy()

    expect(screen.getByText('Children')).toHaveClass('nhsuk-hero__wrapper')
    expect(screen.getByText('Children')).not.toHaveClass('nhsuk-hero-content')
  })

  it('renders HeroContent when there are children and imageSrc', () => {
    const { container } = render(<Hero imageSrc="image.png">Children</Hero>)

    expect(container.querySelector('.nhsuk-width-container')).toBeTruthy()
    expect(container.querySelector('.nhsuk-width-container.nhsuk-hero--border')).toBeTruthy()
    expect(container.querySelector('.nhsuk-hero__arrow')).toBeTruthy()

    expect(screen.getByText('Children')).not.toHaveClass('nhsuk-hero__wrapper')
    expect(screen.getByText('Children')).toHaveClass('nhsuk-hero-content')
  })

  it('renders null HeroContent with no children', () => {
    const { container } = render(<Hero />)

    expect(container.querySelector('.nhsuk-width-container')).toBeFalsy()
  })

  describe('Hero.Text', () => {
    it('matches snapshot', () => {
      const { container } = render(<Hero.Text>Text</Hero.Text>)

      expect(container.textContent).toBe('Text')
      expect(container).toMatchSnapshot('Hero.Text')
    })
  })

  describe('Hero.Heading', () => {
    it('matches snapshot', () => {
      const { container } = render(<Hero.Heading>Text</Hero.Heading>)

      expect(container.textContent).toBe('Text')
      expect(container).toMatchSnapshot('Hero.Heading')
    })
  })
})
