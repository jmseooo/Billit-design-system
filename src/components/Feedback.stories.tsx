import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toast, Tooltip } from './Feedback'
import { ResultCard, InfoBox } from './Cards'
import { Text } from './Text'

const meta = { title: '컴포넌트/Feedback', tags: ['autodocs'] } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const ErrorToast: Story = { name: 'Toast · 에러', render: () => <Toast message="중복된 닉네임입니다." /> }
export const RecentTooltip: Story = { name: 'Tooltip', render: () => <Tooltip text="최근 로그인" /> }
export const Result: Story = {
  name: 'ResultCard',
  render: () => (
    <div style={{ display: 'grid', gap: 12, width: 288 }}>
      <ResultCard name="여행명" meta="참여 제한 1/6" date="2026.10.00~2026.10.00" />
      <ResultCard name="여행명" meta="참여불가" date="2026.10.00~2026.10.00" blocked />
    </div>
  ),
}
export const Info: Story = { name: 'InfoBox', render: () => <InfoBox title="닉네임 안내" items={['여행방 참여 이후에 수정할 수 있습니다.']} /> }
export const GradientTitle: Story = {
  name: 'Text · 그라데이션 제목',
  render: () => (
    <Text as="h2" variant="headline-1" gradient>
      이 여행방에서 사용할 닉네임을
      <br />
      설정해주세요
    </Text>
  ),
}
