import { AsteriskIcon, CheckIcon, ChevronRightIcon } from '../icons'

export interface CheckboxProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  /** 필수 항목이면 빨간 별표 */
  required?: boolean
  /** 오른쪽 화살표 (약관 보기 등) */
  onMore?: () => void
}

/** Figma: Selection / Check — 24×24, 모서리 4, 기본 Gray 002 · 선택 40 */
export function Checkbox({ label, checked, onChange, required, onMore }: CheckboxProps) {
  return (
    <div className="bl-check">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        className="bl-check__main bl-text-label-1 bl-medium"
        onClick={() => onChange(!checked)}
      >
        <span className="bl-check__box" aria-hidden>
          {checked && <CheckIcon />}
        </span>
        <span className="bl-check__label">
          {label}
          {required && <AsteriskIcon className="bl-check__required" title="필수" width={9} height={9} />}
        </span>
      </button>
      {onMore && (
        <button type="button" className="bl-check__more" aria-label={`${label} 보기`} onClick={onMore}>
          <ChevronRightIcon />
        </button>
      )}
    </div>
  )
}
