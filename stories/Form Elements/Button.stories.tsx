import { Button } from '#components/form-elements/button/index.js'

import preview from '../../.storybook/preview.js'

const meta = preview.meta({
  title: 'Form Elements/Button',
  component: Button,
  parameters: {
    docs: {
      subtitle:
        'To learn more about the button component and when to use it, visit the [design system in the NHS digital service manual](https://service-manual.nhs.uk/design-system/components/button) for guidance, examples and options.'
    }
  },
  render: (args) => <Button {...args} />
})

export const Default = meta.story({
  name: 'Button default',
  args: {
    children: 'Save and continue'
  }
})

export const SmallDefault = meta.story({
  name: 'Button default, small',
  args: {
    small: true,
    children: 'Save and continue'
  }
})

export const Secondary = meta.story({
  name: 'Button secondary',
  args: {
    secondary: true,
    children: 'Find my location'
  }
})

export const SmallSecondary = meta.story({
  name: 'Button secondary, small',
  args: {
    secondary: true,
    small: true,
    children: 'Find my location'
  }
})

export const Warning = meta.story({
  name: 'Button warning',
  args: {
    warning: true,
    children: 'Yes, delete this vaccine'
  }
})

export const SmallWarning = meta.story({
  name: 'Button warning, small',
  args: {
    warning: true,
    small: true,
    children: 'Yes, delete this vaccine'
  }
})

export const Login = meta.story({
  name: 'Button login',
  args: {
    login: true,
    children: 'Continue to NHS login'
  }
})

export const SmallLogin = meta.story({
  name: 'Button login, small',
  args: {
    login: true,
    small: true,
    children: 'Continue to NHS login'
  }
})

export const Reverse = meta.story({
  name: 'Button reverse',
  args: {
    reverse: true,
    children: 'Log out'
  },
  globals: {
    backgrounds: { value: 'dark' }
  }
})

export const SmallReverse = meta.story({
  name: 'Button reverse, small',
  args: {
    reverse: true,
    small: true,
    children: 'Log out'
  },
  globals: {
    backgrounds: { value: 'dark' }
  }
})

export const Disabled = meta.story({
  name: 'Button disabled',
  args: {
    disabled: true,
    children: 'Disabled button'
  }
})

export const SmallDisabled = meta.story({
  name: 'Button disabled, small',
  args: {
    small: true,
    disabled: true,
    children: 'Disabled button'
  }
})

export const AsALink = meta.story({
  name: 'Button as a link',
  args: {
    href: '/',
    children: 'Link button'
  }
})

export const SmallAsALink = meta.story({
  name: 'Button as a link, small',
  args: {
    href: '/',
    small: true,
    children: 'Link button'
  }
})

export const PreventDoubleClickButton = meta.story({
  name: 'Button with double click prevented',
  args: {
    preventDoubleClick: true,
    onClick: () => console.log(new Date()),
    children: 'Save and continue'
  }
})

export const PreventDoubleClickLinkButton = meta.story({
  name: 'Button as a link with double click prevented',
  args: {
    href: '#',
    preventDoubleClick: true,
    onClick: () => console.log(new Date()),
    children: 'Save and continue'
  }
})
