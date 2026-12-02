import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './Checkbox'

const meta = {
  title: '컴포넌트/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: '만 18세 이상입니다.', checked: false, required: true, onChange: () => {}, onMore: () => {} },
  parameters: {
    docs: { description: { component: '약관·동의 항목. 필수 항목에는 빨간 별표를 붙이고, 오른쪽 화살표로 상세를 엽니다.' } },
  },
} satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = {}
export const Checked: Story = { args: { checked: true } }
export const Optional: Story = { args: { label: '마케팅 활용 동의 (선택)', required: false } }
export const Interactive: Story = {
  name: '직접 눌러 보기',
  render: (args) => {
    const [on, setOn] = useState(false)
    return <Checkbox {...args} checked={on} onChange={setOn} />
  },
}
