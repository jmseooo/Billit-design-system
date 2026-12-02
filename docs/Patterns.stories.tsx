import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Checkbox, Dialog, Header, InfoBox, ResultCard, Text, TextField, Toast } from '../src'

const meta = { title: '패턴/예시', parameters: { layout: 'fullscreen' } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const Frame = ({ children, bg = 'var(--billit-color-bg-page)' }: { children: React.ReactNode; bg?: string }) => (
  <div style={{ position: 'relative', width: 375, minHeight: 560, background: bg, overflow: 'hidden' }}>{children}</div>
)

export const InviteResult: Story = {
  name: '초대 코드 검색 결과',
  render: () => (
    <Frame>
      <Dialog title="검색 결과" onClose={() => {}} footer={<Button variant="dark">이 여행 참여하기</Button>}>
        <div style={{ display: 'grid', gap: 18 }}>
          <TextField aria-label="참여코드 검색" defaultValue="0000" onSearch={() => {}} />
          <ResultCard name="여행명" meta="참여 제한 1/6" date="2026.10.00~2026.10.00" />
          <div style={{ height: 90 }} />
        </div>
      </Dialog>
    </Frame>
  ),
}

export const NicknameError: Story = {
  name: '닉네임 · 중복 에러',
  render: () => (
    <Frame>
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 14 }}>
        <Toast message="중복된 닉네임입니다." />
      </div>
      <div style={{ padding: '18px 24px', display: 'grid', gap: 28 }}>
        <Text as="h2" variant="headline-1" gradient>
          이 여행방에서 사용할 닉네임을
          <br />
          설정해주세요
        </Text>
        <TextField label="닉네임" aria-label="닉네임" value="빌릿" readOnly maxLength={10} showCounter invalid helperText="한글, 영문, 숫자 1~10자" />
        <InfoBox title="닉네임 안내" items={['여행방 참여 이후에 수정할 수 있습니다.']} />
        <Button disabled>이 여행 참여하기</Button>
      </div>
    </Frame>
  ),
}

const items = [
  { label: '만 18세 이상입니다.', required: true },
  { label: '개인 정보 동의', required: true },
  { label: '개인 정보 동의서', required: true },
  { label: '마케팅 활용 동의 (선택)', required: false },
]
export const Consent: Story = {
  name: '회원가입 동의',
  render: () => {
    const [on, setOn] = useState([true, true, false, false])
    const ready = items.every((it, i) => !it.required || on[i])
    return (
      <Frame bg="#fff">
        <Header title="정보 입력" onBack={() => {}} />
        <div style={{ padding: '30px 24px', display: 'grid', gap: 40 }}>
          <Text as="h2" variant="heading-2" gradient>
            꼭 필요한 동의를 추렸어요.
          </Text>
          <div style={{ display: 'grid', gap: 18 }}>
            {items.map((it, i) => (
              <Checkbox key={it.label} label={it.label} required={it.required} checked={on[i]} onChange={(v) => setOn(on.map((x, j) => (j === i ? v : x)))} onMore={() => {}} />
            ))}
          </div>
          <Button disabled={!ready}>{ready ? '동의하고 회원가입 완료하기' : '회원가입 완료하기'}</Button>
        </div>
      </Frame>
    )
  },
}
