import { useId, type ReactNode } from 'react'
import { CloseIcon } from '../icons'

export interface DialogProps {
  title: string
  onClose: () => void
  children?: ReactNode
  footer?: ReactNode
}

/**
 * Figma: 초대 코드 팝업 — 너비 328, 모서리 30, 뒤 배경 rgba(26,26,26,0.6).
 * 공통 규칙: 바깥을 눌러도 닫히지 않고 X 버튼으로만 닫힘.
 * 부모 요소가 position: relative 여야 그 영역을 덮음.
 */
export function Dialog({ title, onClose, children, footer }: DialogProps) {
  const titleId = useId()
  return (
    <div className="bl-dialog-dim">
      <div className="bl-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h2 id={titleId} className="bl-dialog__title bl-text-heading-1">
          {title}
        </h2>
        <button type="button" className="bl-dialog__close" aria-label="닫기" onClick={onClose}>
          <CloseIcon />
        </button>
        {children && <div className="bl-dialog__body">{children}</div>}
        {footer && <div className="bl-dialog__footer">{footer}</div>}
      </div>
    </div>
  )
}
