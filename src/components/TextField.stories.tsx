import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField } from './TextField'

const meta = {
  title: '컴포넌트/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { placeholder: '닉네임을 입력해주세요', 'aria-label': '닉네임' },
  parameters: {
    docs: {
      description: {
        component:
          '한 줄 입력칸. 테두리 색으로 상태를 알립니다 — 기본 `border-default`, 입력 중 `border-focus`, 에러 `border-error`. 에러 문구는 입력칸 바로 아래에 한 줄로 씁니다.',
      },
    },
  },
} satisfies Meta<typeof TextField>
export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = { args: { maxLength: 10, showCounter: true, helperText: '한글, 영문, 숫자 1~10자', value: '', readOnly: true } }
export const Valid: Story = { args: { maxLength: 10, showCounter: true, helperText: '한글, 영문, 숫자 1~10자', value: '김예은', valid: true, readOnly: true } }
export const Error: Story = {
  args: { label: '닉네임', maxLength: 10, showCounter: true, value: '김예 은 @', errorText: '공백 또는 특수문자는 포함할 수 없어요.', readOnly: true },
}
export const Search: Story = { args: { placeholder: '참여코드를 검색해주세요', 'aria-label': '참여코드 검색', onSearch: () => {}, value: '', readOnly: true } }

export const Interactive: Story = {
  name: '직접 입력해 보기',
  render: () => {
    const [v, setV] = useState('')
    const invalid = v !== '' && !/^[가-힣A-Za-z0-9]+$/.test(v)
    return (
      <TextField
        aria-label="닉네임"
        placeholder="닉네임을 입력해주세요"
        maxLength={10}
        showCounter
        value={v}
        onChange={(e) => setV(e.target.value)}
        label={invalid ? '닉네임' : undefined}
        errorText={invalid ? '공백 또는 특수문자는 포함할 수 없어요.' : undefined}
        helperText="한글, 영문, 숫자 1~10자"
        valid={v !== '' && !invalid}
      />
    )
  },
}
