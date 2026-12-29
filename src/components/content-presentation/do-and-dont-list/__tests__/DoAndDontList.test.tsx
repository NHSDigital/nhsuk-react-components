import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { renderClient, renderServer } from '#util/components'

import { DoAndDontList } from '..'

describe('DoAndDontList', () => {
  describe('list type "do"', () => {
    it('matches snapshot', async () => {
      const { container } = await renderClient(<DoAndDontList listType="do" />, {
        className: 'nhsuk-do-dont-list'
      })

      expect(container).toMatchSnapshot('DoDontList-Do')
    })

    it('matches snapshot (via server)', async () => {
      const { container, element } = renderServer(<DoAndDontList listType="do" />, {
        className: 'nhsuk-do-dont-list'
      })

      expect(container).toMatchSnapshot('server')

      await renderClient(element, {
        className: 'nhsuk-do-dont-list',
        hydrate: true,
        container
      })

      expect(container).toMatchSnapshot('client')
    })

    it('forwards refs', async () => {
      const ref = createRef<HTMLDivElement>()

      const { modules } = await renderClient(<DoAndDontList listType="do" ref={ref} />, {
        className: 'nhsuk-do-dont-list'
      })

      const [listEl] = modules

      expect(ref.current).toBe(listEl)
      expect(ref.current).toHaveClass('nhsuk-do-dont-list')
    })

    it('adds the correct headings', () => {
      render(<DoAndDontList listType="do" />)

      const headingEl = screen.getByRole('heading', { level: 3, name: 'Do' })

      expect(headingEl).toHaveClass('nhsuk-do-dont-list__label')
    })

    it('adds the correct classes', () => {
      render(<DoAndDontList listType="do" />)

      const listEl = screen.getByRole('list')

      expect(listEl).toHaveProperty('tagName', 'UL')
      expect(listEl).toHaveClass('nhsuk-list--tick')
      expect(listEl).not.toHaveClass('nhsuk-list--cross')
    })

    describe('dev warning', () => {
      jest.spyOn(console, 'warn').mockImplementation()
      afterEach(() => {
        jest.clearAllMocks()
      })

      it('should not warn when using do list', () => {
        render(<DoAndDontList listType="do" />)

        expect(console.warn).not.toHaveBeenCalled()
      })
    })
  })

  describe('list type "dont"', () => {
    it('matches snapshot', async () => {
      const { container } = await renderClient(<DoAndDontList listType="dont" />, {
        className: 'nhsuk-do-dont-list'
      })

      expect(container).toMatchSnapshot('DoDontList-Dont')
    })

    it('matches snapshot (via server)', async () => {
      const { container, element } = renderServer(<DoAndDontList listType="dont" />, {
        className: 'nhsuk-do-dont-list'
      })

      expect(container).toMatchSnapshot('server')

      await renderClient(element, {
        className: 'nhsuk-do-dont-list',
        hydrate: true,
        container
      })

      expect(container).toMatchSnapshot('client')
    })

    it('adds the correct headings', () => {
      render(<DoAndDontList listType="dont" />)

      const headingEl = screen.getByRole('heading', { level: 3, name: "Don't" })

      expect(headingEl).toHaveClass('nhsuk-do-dont-list__label')
    })

    it('adds the correct classes', () => {
      render(<DoAndDontList listType="dont" />)

      const listEl = screen.getByRole('list')

      expect(listEl).toHaveProperty('tagName', 'UL')
      expect(listEl).not.toHaveClass('nhsuk-list--tick')
      expect(listEl).toHaveClass('nhsuk-list--cross')
    })
  })

  describe('DoDontList.Item', () => {
    it('matches snapshot', () => {
      const { container } = render(<DoAndDontList.Item>Text</DoAndDontList.Item>)

      expect(container).toMatchSnapshot('DoDontList.Item')
    })

    describe('list type "do"', () => {
      it('inherits type from context', async () => {
        const { modules } = await renderClient(
          <DoAndDontList listType="do">
            <DoAndDontList.Item>Do</DoAndDontList.Item>
          </DoAndDontList>,
          { className: 'nhsuk-do-dont-list' }
        )

        const [listEl] = modules
        const tickIconEl = listEl.querySelector('.nhsuk-icon--tick')
        const crossIconEl = listEl.querySelector('.nhsuk-icon--cross')

        expect(tickIconEl).toBeInTheDocument()
        expect(crossIconEl).not.toBeInTheDocument()
      })

      it('items render custom prefix text', () => {
        render(
          <DoAndDontList listType="do">
            <DoAndDontList.Item prefixText="do ">something good 1</DoAndDontList.Item>
            <DoAndDontList.Item>something good 2</DoAndDontList.Item>
            <DoAndDontList.Item prefixText={<span>also do </span>}>
              something good 3
            </DoAndDontList.Item>
            <DoAndDontList.Item prefixText={undefined}>something good 4</DoAndDontList.Item>
            <DoAndDontList.Item prefixText={null}>something good 5</DoAndDontList.Item>
          </DoAndDontList>
        )

        const listEl = screen.getByRole('list')
        const itemEls = screen.getAllByRole('listitem')

        expect(listEl).toHaveClass('nhsuk-list--tick')
        expect(itemEls).toHaveLength(5)
        expect(itemEls[0]).toHaveTextContent(/^do something good 1$/)
        expect(itemEls[1]).toHaveTextContent(/^something good 2$/)
        expect(itemEls[2]).toHaveTextContent(/^also do something good 3$/)
        expect(itemEls[3]).toHaveTextContent(/^something good 4$/)
        expect(itemEls[4]).toHaveTextContent(/^something good 5$/)
      })
    })

    describe('list type "dont"', () => {
      it('inherits type from context', async () => {
        const { modules } = await renderClient(
          <DoAndDontList listType="dont">
            <DoAndDontList.Item>Don&apos;t</DoAndDontList.Item>
          </DoAndDontList>,
          { className: 'nhsuk-do-dont-list' }
        )

        const [listEl] = modules
        const tickIconEl = listEl.querySelector('.nhsuk-icon--tick')
        const crossIconEl = listEl.querySelector('.nhsuk-icon--cross')

        expect(tickIconEl).not.toBeInTheDocument()
        expect(crossIconEl).toBeInTheDocument()
      })

      it("item includes 'do not' by default", () => {
        render(
          <DoAndDontList listType="dont">
            <DoAndDontList.Item>do something bad</DoAndDontList.Item>
          </DoAndDontList>
        )

        const listEl = screen.getByRole('list')

        expect(listEl).toHaveClass('nhsuk-list--cross')
        expect(listEl).toHaveTextContent(/^do not do something bad$/)
      })

      it('items render custom prefix text', () => {
        render(
          <DoAndDontList listType="dont">
            <DoAndDontList.Item prefixText="do not ">do something bad 1</DoAndDontList.Item>
            <DoAndDontList.Item>do something bad 2</DoAndDontList.Item>
            <DoAndDontList.Item prefixText={<span>don&apos;t do </span>}>
              something bad 3
            </DoAndDontList.Item>
            <DoAndDontList.Item prefixText={undefined}>something bad 4</DoAndDontList.Item>
            <DoAndDontList.Item prefixText={null}>something bad 5</DoAndDontList.Item>
          </DoAndDontList>
        )

        const listEl = screen.getByRole('list')
        const itemEls = screen.getAllByRole('listitem')

        expect(listEl).toHaveClass('nhsuk-list--cross')
        expect(itemEls).toHaveLength(5)
        expect(itemEls[0]).toHaveTextContent(/^do not do something bad 1$/)
        expect(itemEls[1]).toHaveTextContent(/^do not do something bad 2$/)
        expect(itemEls[2]).toHaveTextContent(/^don't do something bad 3$/)
        expect(itemEls[3]).toHaveTextContent(/^do not something bad 4$/)
        expect(itemEls[4]).toHaveTextContent(/^something bad 5$/)
      })
    })
  })
})
