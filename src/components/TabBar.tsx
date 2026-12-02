import type { ReactNode } from 'react'
import { TabCameraIcon, TabHomeIcon, TabProfileIcon, TabReceiptIcon } from '../icons'

export type TabKey = 'home' | 'quick' | 'receipt' | 'my'

const tabs: { key: TabKey; label: string; icon: ReactNode }[] = [
  { key: 'home', label: '여행 관리', icon: <TabHomeIcon /> },
  { key: 'quick', label: '빠른 입력', icon: <TabCameraIcon /> },
  { key: 'receipt', label: '정산 내역', icon: <TabReceiptIcon /> },
  { key: 'my', label: '마이', icon: <TabProfileIcon /> },
]

export interface TabBarProps {
  active: TabKey
  onChange?: (key: TabKey) => void
}

/** Figma: Navigation / Tab Bar — 탭 4개, 활성 Gray 008 · 비활성 Gray 004 */
export function TabBar({ active, onChange }: TabBarProps) {
  return (
    <nav className="bl-tabbar" aria-label="주요 메뉴">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          className="bl-tab bl-text-label-1"
          aria-current={tab.key === active ? 'page' : undefined}
          onClick={() => onChange?.(tab.key)}
        >
          <span className="bl-tab__icon">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
