import {
  ArrowLeftIcon,
  ArrowRightCircleIcon,
  ArrowRightIcon,
  ChevronRightCircleIcon,
  CrossIcon,
  SearchIcon,
  TickIcon,
  UserIcon
} from '#components/content-presentation/icons/individual/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Content Presentation/Icons'
})

export const ArrowLeft = meta.story({
  name: 'Arrow left',
  render: () => <ArrowLeftIcon />
})

export const ArrowRight = meta.story({
  name: 'Arrow right',
  render: () => <ArrowRightIcon />
})

export const ArrowRightCircle = meta.story({
  name: 'Arrow right circle',
  render: () => <ArrowRightCircleIcon />
})

export const ChevronRightCircle = meta.story({
  name: 'Chevron right circle',
  render: () => <ChevronRightCircleIcon />
})

export const Cross = meta.story({
  render: () => <CrossIcon />
})

export const Search = meta.story({
  render: () => <SearchIcon />
})

export const Tick = meta.story({
  render: () => <TickIcon />
})

export const User = meta.story({
  render: () => <UserIcon />
})
