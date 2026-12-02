import type { ElementType, ReactNode } from 'react'

export type TextVariant =
  | 'title-3'
  | 'heading-1'
  | 'heading-2'
  | 'headline-1'
  | 'body-1'
  | 'body-2'
  | 'label-1'
  | 'caption-1'
  | 'caption-2'

export interface TextProps {
  variant: TextVariant
  /** Medium(500) 굵기. 지원: body-1, body-2, label-1, caption-2 */
  medium?: boolean
  /** Figma text_gr — 제목 그라데이션 */
  gradient?: boolean
  as?: ElementType
  className?: string
  children: ReactNode
}

/** Figma Typography 스타일을 그대로 쓰는 글자 컴포넌트 */
export function Text({ variant, medium, gradient, as: Tag = 'span', className = '', children }: TextProps) {
  return (
    <Tag className={`bl-text-${variant} ${medium ? 'bl-medium' : ''} ${gradient ? 'bl-gradient' : ''} ${className}`.trim()}>
      {children}
    </Tag>
  )
}
