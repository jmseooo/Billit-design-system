import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { CheckBadgeIcon, SearchIcon } from '../icons'

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 입력칸 위 라벨 (Figma: 에러 상태에서만 표시) */
  label?: string
  /** 입력칸 아래 도움말 */
  helperText?: ReactNode
  /** 에러 문구. 있으면 빨간 테두리 + 빨간 문구 */
  errorText?: string
  /** 오른쪽 글자 수 표시 (maxLength 필요) */
  showCounter?: boolean
  /** 오른쪽 검색 아이콘 버튼 */
  onSearch?: () => void
  /** 도움말 옆 확인 표시 (규칙 통과) */
  valid?: boolean
  /** 문구 없이 빨간 테두리만 (예: 중복 닉네임 — 문구는 토스트로) */
  invalid?: boolean
}

/** Figma: Input / Text — 높이 48, 모서리 12, 테두리 기본 Gray 002 · 입력 중 30 · 에러 alert */
export function TextField({
  label,
  helperText,
  errorText,
  showCounter,
  onSearch,
  valid,
  invalid,
  id,
  maxLength,
  value,
  className = '',
  ...props
}: TextFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const helpId = `${inputId}-help`
  const length = typeof value === 'string' ? value.length : 0
  return (
    <div className={`bl-field ${errorText || invalid ? 'bl-field--error' : ''} ${className}`.trim()}>
      {label && (
        <label className="bl-field__label bl-text-label-1 bl-medium" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className="bl-field__box">
        <input
          id={inputId}
          className="bl-field__input bl-text-body-2 bl-medium"
          maxLength={maxLength}
          value={value}
          aria-invalid={errorText || invalid ? true : undefined}
          aria-describedby={helperText || errorText ? helpId : undefined}
          {...props}
        />
        {showCounter && maxLength && (
          <span className="bl-field__counter bl-text-caption-2">
            {length}/{maxLength}
          </span>
        )}
        {onSearch && (
          <button type="button" className="bl-field__icon" aria-label="검색" onClick={onSearch}>
            <SearchIcon />
          </button>
        )}
      </div>
      {(errorText || helperText) && (
        <p id={helpId} className={`bl-field__help bl-text-caption-2 bl-medium ${errorText ? 'bl-field__help--error' : ''}`}>
          {errorText ?? helperText}
          {!errorText && valid && <CheckBadgeIcon title="사용 가능" />}
        </p>
      )}
    </div>
  )
}
