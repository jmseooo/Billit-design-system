import { InfoCircleIcon, TooltipArrowIcon } from '../icons'

/** Figma: Feedback / Toast — 에러 알림. 상단 60px, 2.2초 뒤 사라지는 용도 */
export function Toast({ message }: { message: string }) {
  return (
    <div className="bl-toast bl-text-caption-1" role="alert">
      <InfoCircleIcon />
      {message}
    </div>
  )
}

/** Figma: Feedback / Tooltip — 말풍선 (예: 최근 로그인) */
export function Tooltip({ text }: { text: string }) {
  return (
    <span className="bl-tooltip">
      <span className="bl-tooltip__body bl-text-caption-1">{text}</span>
      <TooltipArrowIcon className="bl-tooltip__arrow" width={8.66} height={7.5} />
    </span>
  )
}
