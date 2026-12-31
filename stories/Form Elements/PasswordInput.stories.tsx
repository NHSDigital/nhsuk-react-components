import { PasswordInput } from '#components/form-elements/password-input/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Form Elements/Password input',
  component: PasswordInput,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the password input component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/password-input) for guidance, examples and options.'
    }
  },
  args: {
    id: 'input-example',
    name: 'example',
    label: 'Password',
    labelProps: { isPageHeading: true, size: 'l' }
  },
  argTypes: {
    ref: { table: { disable: true } }
  }
})

export const Default = meta.story({
  name: 'Password input default'
})

export const WithHint = meta.story({
  name: 'Password input with hint',
  args: {
    hint: 'It probably has some letters, numbers and maybe even some symbols in it'
  }
})

export const WithErrorOnly = meta.story({
  name: 'Password input with error only',
  args: {
    error: true
  }
})

export const WithError = meta.story({
  name: 'Password input with error message',
  args: {
    error: 'Enter a password'
  }
})

export const WithErrorAndHint = meta.story({
  name: 'Password input with error message and hint',
  args: {
    error: 'Enter a password',
    hint: 'It probably has some letters, numbers and maybe even some symbols in it'
  }
})

export const WithValue = meta.story({
  name: 'Password input with value',
  args: {
    defaultValue: '3.14159'
  }
})

export const WithPrefix = meta.story({
  name: 'Password input with prefix',
  args: {
    label: 'Secret code',
    labelProps: { isPageHeading: true, size: 'm' },
    buttonProps: { login: true },
    defaultValue: '3.14159',
    prefix: 'PIN',
    width: 5,
    code: true
  }
})

export const WithPrefixAndError = meta.story({
  name: 'Password input with prefix and error message',
  args: {
    label: 'Secret code',
    labelProps: { isPageHeading: true, size: 'm' },
    buttonProps: { login: true },
    error: 'Enter secret code',
    prefix: 'PIN',
    width: 5,
    code: true
  }
})

export const WithTranslations = meta.story({
  name: 'Password input with translations',
  args: {
    label: 'Cyfrinair',
    i18n: {
      showPassword: 'Datguddia',
      hidePassword: 'Cuddio',
      showPasswordAriaLabel: 'Datgelu cyfrinair',
      hidePasswordAriaLabel: 'Cuddio cyfrinair',
      passwordShownAnnouncement: 'Mae eich cyfrinair yn weladwy.',
      passwordHiddenAnnouncement: "Mae eich cyfrinair wedi'i guddio."
    }
  }
})
