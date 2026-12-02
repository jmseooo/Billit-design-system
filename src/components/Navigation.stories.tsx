import type { Meta, StoryObj } from '@storybook/react-vite'
import { Header } from './Header'
import { TabBar } from './TabBar'
import { StepIndicator } from './StepIndicator'

const meta = { title: '컴포넌트/Navigation', tags: ['autodocs'], parameters: { layout: 'fullscreen' } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const BackHeader: Story = { name: 'Header · 뒤로가기', render: () => <Header title="닉네임 설정" onBack={() => {}} /> }
export const BrandHeader: Story = { name: 'Header · 브랜드', render: () => <Header variant="brand" title="Billit" onBell={() => {}} /> }
export const Tabs: Story = { name: 'TabBar', render: () => <TabBar active="home" /> }
export const Steps: Story = { name: 'StepIndicator', render: () => <StepIndicator total={4} current={2} /> }
