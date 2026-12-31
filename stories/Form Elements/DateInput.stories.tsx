import { useState } from 'react'

import { DateInput, type DateInputValue } from '#components/form-elements/date-input/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Form Elements/Date input',
  component: DateInput,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the date input component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/date-input) for guidance, examples and options.'
    }
  },
  args: {
    legend: 'What is your date of birth?',
    legendProps: { isPageHeading: true, size: 'l' }
  }
})

export const Default = meta.story({
  name: 'Date input default',
  args: {
    hint: 'For example, 15 3 1984'
  },
  render: (args) => <DateInput {...args} />
})

export const WithErrorOnly = meta.story({
  name: 'Date input with errors only',
  args: {
    error: true
  },
  render: (args) => <DateInput {...args} />
})

export const WithErrorOnlyItems = meta.story({
  name: 'Date input with errors only (using items)',
  render: (args) => (
    <DateInput {...args}>
      <DateInput.Day error />
      <DateInput.Month error />
      <DateInput.Year error />
    </DateInput>
  )
})

export const WithError = meta.story({
  name: 'Date input with error message',
  args: {
    error: 'Enter your date of birth'
  },
  render: (args) => <DateInput {...args} />
})

export const WithErrorDay = meta.story({
  name: 'Date input with error on day input',
  args: {
    error: 'Date of birth must include a day'
  },
  render: (args) => (
    <DateInput {...args}>
      <DateInput.Day />
      <DateInput.Month defaultValue="3" error={false} />
      <DateInput.Year defaultValue="1984" error={false} />
    </DateInput>
  )
})

export const WithErrorMonth = meta.story({
  name: 'Date input with error on month input',
  args: {
    error: 'Date of birth must include a month'
  },
  render: (args) => (
    <DateInput {...args}>
      <DateInput.Day defaultValue="15" error={false} />
      <DateInput.Month />
      <DateInput.Year defaultValue="1984" error={false} />
    </DateInput>
  )
})

export const WithErrorYear = meta.story({
  name: 'Date input with error on year input',
  args: {
    error: 'Date of birth must include a year'
  },
  render: (args) => (
    <DateInput {...args}>
      <DateInput.Day defaultValue="15" error={false} />
      <DateInput.Month defaultValue="3" error={false} />
      <DateInput.Year />
    </DateInput>
  )
})

export const WithErrorAndHint = meta.story({
  name: 'Date input with error message and hint',
  args: {
    hint: 'For example, 15 3 1984',
    error: 'Enter your date of birth'
  },
  render: (args) => <DateInput {...args} />
})

export const WithValue = meta.story({
  name: 'Date input with value',
  args: {
    defaultValue: {
      day: '20',
      month: '09',
      year: '1996'
    }
  }
})

export const WithValues = meta.story({
  name: 'Date input with values',
  args: {
    defaultValue: {
      day: '20',
      month: '09',
      year: '1996'
    }
  },
  render: ({ defaultValue, ...args }) => (
    <DateInput {...args}>
      <DateInput.Day defaultValue={defaultValue?.day} />
      <DateInput.Month defaultValue={defaultValue?.month} />
      <DateInput.Year defaultValue={defaultValue?.year} />
    </DateInput>
  )
})

export const WithValueControlled = meta.story({
  name: 'Date input with value, controlled',
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    value: {
      day: '20',
      month: '09',
      year: '1996'
    }
  }
})

export const WithValuesControlled = meta.story({
  name: 'Date input with values, controlled',
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    value: {
      day: '20',
      month: '09',
      year: '1996'
    }
  },
  render: ({ value, ...args }) => {
    return (
      <DateInput {...args}>
        <DateInput.Day value={value?.day} />
        <DateInput.Month value={value?.month} />
        <DateInput.Year value={value?.year} />
      </DateInput>
    )
  }
})

export const WithValueStateControlled = meta.story({
  name: 'Date input with value state, controlled',
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render: function WithValueStateControlledRender(args) {
    const [value, setValue] = useState<Partial<DateInputValue> | undefined>({
      day: '20',
      month: '09',
      year: '1996'
    })

    return <DateInput value={value} onChange={(e) => setValue(e.currentTarget.value)} {...args} />
  }
})

export const OnChangeHandler = meta.story({
  name: 'Date input change handler',
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render: (args) => (
    <>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>Change handler is fired using the generated IDs and names</li>
        <li>The value is passed through</li>
      </ul>

      <hr />

      <DateInput onChange={(e) => console.log(e.target.value)} {...args} />
    </>
  )
})
