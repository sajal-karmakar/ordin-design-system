import { Button } from './Button';

export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
      description: 'Visual style of the button',
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: 'Height and padding',
    },
    disabled: { control: 'boolean' },
    children: { control: 'text', description: 'Button label' },
  },
  args: { children: 'Button', size: 'md', disabled: false },
};

export const Primary = { args: { variant: 'primary' } };
export const Secondary = { args: { variant: 'secondary' } };
export const Outline = { args: { variant: 'outline' } };
export const Ghost = { args: { variant: 'ghost' } };
export const Destructive = { args: { variant: 'destructive', children: 'Delete' } };
export const Disabled = { args: { variant: 'primary', disabled: true } };
export const Large = { args: { variant: 'primary', size: 'lg' } };