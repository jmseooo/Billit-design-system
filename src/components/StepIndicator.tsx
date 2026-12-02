/** Figma: Onboarding / Step Indicator — 2px 막대, 진행 Gray 006 · 남은 단계 Gray 002 */
export function StepIndicator({ total, current }: { total: number; current: number }) {
  return (
    <div className="bl-steps" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current} aria-label={`${total}단계 중 ${current}단계`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`bl-steps__bar ${i < current ? 'bl-steps__bar--done' : ''}`} />
      ))}
    </div>
  )
}
