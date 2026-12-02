import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta = {
  title: '컴포넌트/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: '이 여행 참여하기', variant: 'primary', disabled: false },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'secondary', 'dark'] } },
  parameters: {
    docs: {
      description: {
        component:
          '화면 하단의 주요 행동 버튼. **primary**는 화면당 하나, **secondary**는 건너뛰기 같은 보조 행동, **dark**는 팝업 안의 확정 행동에 씁니다. 조건이 안 맞으면 `disabled`로 회색 처리하고, 문구는 바꾸지 않습니다.',
      },
    },
  },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: '건너뛰기' } }
export const Dark: Story = { args: { variant: 'dark' } }
export const Disabled: Story = { args: { disabled: true, children: '회원가입 완료하기' } }
