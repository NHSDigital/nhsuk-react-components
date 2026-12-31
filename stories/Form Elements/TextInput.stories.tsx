import { Button } from '#components/form-elements/button/Button.js'
import { TextInput, type TextInputProps } from '#components/form-elements/text-input/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Form Elements/Text input',
  component: TextInput,
  excludeStories: /^Example/,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the text input component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/text-input) for guidance, examples and options.'
    }
  },
  args: {
    id: 'input-example',
    name: 'example',
    label: 'What is your full name?',
    labelProps: { isPageHeading: true, size: 'l' }
  },
  argTypes: {
    ref: { table: { disable: true } }
  }
})

export const Default = meta.story({
  name: 'Text input default'
})

export const WithHint = meta.story({
  name: 'Text input with hint',
  args: {
    label: 'What is your NHS number?',
    code: true,
    inputMode: 'numeric',
    spellCheck: false,
    hint: (
      <>
        This is a 10 digit number (like <span className="nhsuk-u-nowrap">999 123 4567</span>) that
        you can find on an NHS letter, prescription or in the NHS App
      </>
    )
  }
})

export const WithErrorOnly = meta.story({
  name: 'Text input with error only',
  args: {
    label: 'What is your NHS number?',
    error: true,
    code: true,
    inputMode: 'numeric',
    spellCheck: false
  }
})

export const WithError = meta.story({
  name: 'Text input with error message',
  args: {
    label: 'What is your NHS number?',
    error: 'Enter NHS number',
    code: true,
    inputMode: 'numeric',
    spellCheck: false
  }
})

export const WithErrorAndHint = meta.story({
  name: 'Text input with error message and hint',
  args: {
    label: 'What is your NHS number?',
    error: 'Enter NHS number',
    code: true,
    inputMode: 'numeric',
    spellCheck: false,
    hint: (
      <>
        This is a 10 digit number (like <span className="nhsuk-u-nowrap">999 123 4567</span>) that
        you can find on an NHS letter, prescription or in the NHS App
      </>
    )
  }
})

export const WithValue = meta.story({
  name: 'Text input with value',
  args: {
    label: 'What is your NHS number?',
    defaultValue: '999 123 4567',
    code: true,
    inputMode: 'numeric',
    spellCheck: false
  }
})

export const WithWidthModifier = meta.story({
  name: 'Text input with width modifier',
  args: {
    label: 'What is your NHS number?',
    width: 10,
    code: true,
    inputMode: 'numeric',
    spellCheck: false,
    hint: (
      <>
        This is a 10 digit number (like <span className="nhsuk-u-nowrap">999 123 4567</span>) that
        you can find on an NHS letter, prescription or in the NHS App
      </>
    )
  }
})

export const WithPrefix = meta.story({
  name: 'Text input with prefix',
  args: {
    label: 'Cost in pounds',
    prefix: '£',
    width: 5
  }
})

export const WithSuffix = meta.story({
  name: 'Text input with suffix',
  args: {
    label: 'Weight in kilograms',
    suffix: 'kg',
    width: 5
  }
})

export const WithPrefixAndSuffix = meta.story({
  name: 'Text input with prefix and suffix',
  args: {
    label: 'Cost per item, in pounds',
    prefix: '£',
    suffix: 'per item',
    width: 5
  }
})

export const WithPrefixAndSuffixAndError = meta.story({
  name: 'Text input with prefix and suffix and error message',
  args: {
    label: 'Cost per item, in pounds',
    error: 'Enter a cost per item, in pounds',
    prefix: '£',
    suffix: 'per item',
    width: 5
  }
})

export const WithButton = meta.story({
  name: 'Text input with button',
  args: {
    label: 'What is your NHS number?',
    width: 10,
    code: true,
    inputMode: 'numeric',
    spellCheck: false,
    formGroupProps: {
      afterInput: (
        <Button secondary small>
          Search
        </Button>
      )
    }
  }
})

export const WithButtonAndError = meta.story({
  name: 'Text input with button and error message',
  args: {
    label: 'What is your NHS number?',
    error: 'Enter NHS number',
    width: 10,
    code: true,
    inputMode: 'numeric',
    spellCheck: false,
    formGroupProps: {
      afterInput: (
        <Button secondary small>
          Search
        </Button>
      )
    }
  }
})

export const ExampleEmail = (args: TextInputProps) => (
  <TextInput
    label="Email address"
    name="contact-by-email"
    className="nhsuk-u-width-two-thirds"
    spellCheck="false"
    {...args}
  />
)

export const ExamplePhoneNumber = (args: TextInputProps) => (
  <TextInput
    label="Phone number"
    name="contact-by-phone"
    type="tel"
    className="nhsuk-u-width-two-thirds"
    {...args}
  />
)

export const ExampleMobilePhoneNumber = (args: TextInputProps) => (
  <TextInput
    label="Mobile phone number"
    name="contact-by-text"
    type="tel"
    className="nhsuk-u-width-two-thirds"
    {...args}
  />
)
