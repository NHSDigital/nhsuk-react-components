import { ReviewDate } from '#patterns/review-date/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Patterns/Review date',
  component: ReviewDate
})

export const Default = meta.story({
  name: 'Review date default',
  args: {
    lastReviewed: '12 Feburary 2016',
    nextReview: '1 Feburary 2019'
  }
})

export const JustLastReview = meta.story({
  name: 'Review date with last review only',
  args: {
    lastReviewed: '12 Feburary 2016'
  }
})

export const JustNextReview = meta.story({
  name: 'Review date with next review only',
  args: {
    nextReview: '1 Feburary 2019'
  }
})
