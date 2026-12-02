import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'dark'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: 주요 행동 · secondary: 건너뛰기 같은 보조 행동 · dark: 팝업 안 확정 행동 */
  variant?: ButtonVariant
  /** 가로를 꽉 채움 (기본값 true) */
  fullWidth?: boolean
}

/** Figma: Button / CTA — 높이 56, 모서리 14, Body 1/SemiBold */
export function Button({ variant = 'primary', fullWidth = true, className = '', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`bl-button bl-text-body-1 bl-button--${variant} ${fullWidth ? 'bl-button--full' : ''} ${className}`.trim()}
      {...props}
    />
  )
}
