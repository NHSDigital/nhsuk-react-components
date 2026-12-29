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
    const { modules } = await renderClient(<Hero imageSrc="image.png" />, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules
    const overlayEl = heroEl.querySelector('.nhsuk-hero__overlay')

    expect(heroEl).toHaveClass('nhsuk-hero--image')
    expect(heroEl).toHaveStyle('background-image: url(image.png);')
    expect(overlayEl).toBeInTheDocument()
  })

  it('adds correct attributes when imageSrc and children are provided', async () => {
    const { modules } = await renderClient(<Hero imageSrc="image.png">Children</Hero>, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules
    const overlayEl = heroEl.querySelector('.nhsuk-hero__overlay')

    expect(heroEl).toHaveClass('nhsuk-hero--image', 'nhsuk-hero--image-description')
    expect(heroEl).toHaveStyle('background-image: url(image.png);')
    expect(overlayEl).toBeInTheDocument()
  })

  it('renders HeroContent when there are children', async () => {
    const { modules } = await renderClient(<Hero>Children</Hero>, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules
    const containerEl = heroEl.querySelector('.nhsuk-width-container')
    const arrowEl = heroEl.querySelector('.nhsuk-hero__arrow')
    const contentEl = screen.getByText('Children')

    expect(containerEl).toBeInTheDocument()
    expect(containerEl).not.toHaveClass('nhsuk-hero--border')
    expect(arrowEl).not.toBeInTheDocument()

    expect(contentEl).toHaveClass('nhsuk-hero__wrapper')
    expect(contentEl).not.toHaveClass('nhsuk-hero-content')
  })

  it('renders HeroContent when there are children and imageSrc', async () => {
    const { modules } = await renderClient(<Hero imageSrc="image.png">Children</Hero>, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules
    const containerEl = heroEl.querySelector('.nhsuk-width-container')
    const arrowEl = heroEl.querySelector('.nhsuk-hero__arrow')
    const contentEl = screen.getByText('Children')

    expect(containerEl).toBeInTheDocument()
    expect(containerEl).toHaveClass('nhsuk-hero--border')
    expect(arrowEl).toBeInTheDocument()

    expect(contentEl).not.toHaveClass('nhsuk-hero__wrapper')
    expect(contentEl).toHaveClass('nhsuk-hero-content')
  })

  it('renders null HeroContent with no children', async () => {
    const { modules } = await renderClient(<Hero />, {
      className: 'nhsuk-hero'
    })

    const [heroEl] = modules
    const containerEl = heroEl.querySelector('.nhsuk-width-container')

    expect(containerEl).not.toBeInTheDocument()
  })

  describe('Hero.Text', () => {
    it('matches snapshot', () => {
      const { container } = render(<Hero.Text>Text</Hero.Text>)

      expect(container).toHaveTextContent(/^Text$/)
      expect(container).toMatchSnapshot('Hero.Text')
    })
  })

  describe('Hero.Heading', () => {
    it('matches snapshot', () => {
      const { container } = render(<Hero.Heading>Text</Hero.Heading>)

      expect(container).toHaveTextContent(/^Text$/)
      expect(container).toMatchSnapshot('Hero.Heading')
    })
  })
})
