import type { ReactNode } from 'react'
import { InfoIcon } from '../icons'

export interface ResultCardProps {
  name: string
  meta: string
  date: string
  /** 참여불가 등 막힌 상태 (빨간 배경) */
  blocked?: boolean
}

/** Figma: 초대 코드 검색 결과 카드 — 기본 10 배경 · 막힘 error_bg 배경 */
export function ResultCard({ name, meta, date, blocked }: ResultCardProps) {
  return (
    <div className={`bl-result ${blocked ? 'bl-result--blocked' : ''}`}>
      <div className="bl-result__row">
        <span className="bl-result__name bl-text-body-2">{name}</span>
        <span className="bl-result__meta bl-text-label-1">{meta}</span>
      </div>
      <span className="bl-result__date">{date}</span>
    </div>
  )
}

/** Figma: 닉네임 안내 박스 — 흰 배경, 모서리 8 */
export function InfoBox({ title, items }: { title: string; items: ReactNode[] }) {
  return (
    <section className="bl-info">
      <h3 className="bl-info__title bl-text-label-1">
        <InfoIcon width={18} height={18} />
        {title}
      </h3>
      <ul className="bl-info__list">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
