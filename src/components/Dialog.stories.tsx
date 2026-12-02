import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from './Dialog'
import { Button } from './Button'
import { TextField } from './TextField'
import { Text } from './Text'

const meta = {
  title: '컴포넌트/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: '가운데 팝업. **바깥을 눌러도 닫히지 않고 X로만 닫힙니다.** 부모가 `position: relative`인 영역을 덮습니다.' } },
  },
  decorators: [(Story) => <div style={{ position: 'relative', height: 480 }}><Story /></div>],
  args: { title: '초대 코드', onClose: () => {} },
} satisfies Meta<typeof Dialog>
export default meta
type Story = StoryObj<typeof meta>

export const InviteCode: Story = {
  args: {
    children: (
      <div style={{ display: 'grid', gap: 24 }}>
        <Text as="p" variant="body-2" className="" >
          <span style={{ display: 'block', textAlign: 'center', color: 'var(--billit-color-text-secondary)' }}>
            전달 받은 초대코드를 입력해주세요.
            <br />
            오픈하기 전 여행방에만 참여할 수 있어요.
          </span>
        </Text>
        <TextField aria-label="초대코드" placeholder="초대코드를 입력해주세요" />
      </div>
    ),
    footer: <Button>여행방 검색하기</Button>,
  },
}
