import type { ReactNode } from 'react'
import { BellIcon, ChevronLeftIcon } from '../icons'

export interface HeaderProps {
  /** back: 가운데 제목 + 뒤로가기 · brand: 왼쪽 로고 글자 + 알림 */
  variant?: 'back' | 'brand'
  title: string
  onBack?: () => void
  onBell?: () => void
  /** 오른쪽 자리 (back 변형) */
  action?: ReactNode
}

/** Figma: Navigation / Header — 높이 44, 좌우 24 */
export function Header({ variant = 'back', title, onBack, onBell, action }: HeaderProps) {
  if (variant === 'brand') {
    return (
      <header className="bl-header bl-header--brand">
        <h1 className="bl-header__title bl-text-heading-2">{title}</h1>
        <button type="button" className="bl-header__side" aria-label="알림" onClick={onBell}>
          <BellIcon width={22} height={22} />
        </button>
      </header>
    )
  }
  return (
    <header className="bl-header">
      <button type="button" className="bl-header__side" aria-label="뒤로 가기" onClick={onBack}>
        <ChevronLeftIcon />
      </button>
      <h1 className="bl-header__title bl-text-body-1">{title}</h1>
      <span className="bl-header__side" aria-hidden={!action}>
        {action}
      </span>
    </header>
  )
}
