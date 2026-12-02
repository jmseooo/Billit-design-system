// 문서용 블록: tokens/*.json 을 직접 읽어 표로 보여줌 → 토큰이 바뀌면 문서도 자동으로 바뀜
import color from '../tokens/color.json'
import space from '../tokens/space.json'
import radius from '../tokens/radius.json'
import typography from '../tokens/typography.json'
import effect from '../tokens/effect.json'

type Leaf = { $value: unknown; $type?: string; $description?: string }
const isLeaf = (n: unknown): n is Leaf => typeof n === 'object' && n !== null && '$value' in n

function flatten(node: Record<string, unknown>, path: string[] = []): { path: string[]; token: Leaf }[] {
  return Object.entries(node).flatMap(([k, v]) =>
    isLeaf(v) ? [{ path: [...path, k], token: v }] : flatten(v as Record<string, unknown>, [...path, k]),
  )
}
const cssVar = (path: string[]) => `--billit-${path.join('-')}`

// "{color.primitive.black}" 같은 참조를 실제 값으로 풀어서 함께 보여줌
function resolve(value: unknown, root: Record<string, unknown>): string {
  const m = typeof value === 'string' && value.match(/^\{(.+)\}$/)
  if (!m) return String(value)
  const node = m[1].split('.').reduce<unknown>((n, k) => (n as Record<string, unknown>)?.[k], root)
  return isLeaf(node) ? resolve(node.$value, root) : String(value)
}
const showValue = (value: unknown, root: Record<string, unknown>) => {
  const r = resolve(value, root)
  return r === String(value) ? r : `${r}  ← ${String(value).slice(1, -1)}`
}
const cell = { padding: '8px 10px', borderBottom: '1px solid #EBEDEF', fontSize: 13, verticalAlign: 'middle' as const }
const code = { fontFamily: 'ui-monospace, monospace', fontSize: 12 }

export function ColorTable({ group }: { group: 'primitive' | 'semantic' }) {
  const all = flatten(color as Record<string, unknown>)
  const rows = all.filter((r) => (group === 'primitive' ? r.path[1] === 'primitive' : r.path[1] !== 'primitive'))
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th style={cell}>색</th>
          <th style={cell}>CSS 변수</th>
          <th style={cell}>값</th>
          <th style={cell}>설명</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ path, token }) => (
          <tr key={path.join('.')}>
            <td style={cell}>
              <span style={{ display: 'inline-block', width: 40, height: 24, borderRadius: 6, border: '1px solid #EBEDEF', background: `var(${cssVar(path)})` }} />
            </td>
            <td style={{ ...cell, ...code }}>{cssVar(path)}</td>
            <td style={{ ...cell, ...code }}>{showValue(token.$value, color as Record<string, unknown>)}</td>
            <td style={cell}>{token.$description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function TypographyTable() {
  const styles = typography.typography as Record<string, Record<string, Record<string, Leaf> & { $description: string }>>
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th style={cell}>미리보기</th>
          <th style={cell}>이름 (Figma)</th>
          <th style={cell}>크기 / 굵기 / 줄높이 / 자간</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(styles).flatMap(([name, weights]) =>
          Object.entries(weights).map(([w, t]) => (
            <tr key={name + w}>
              <td style={cell}>
                <div className="sb-unstyled bl-root">
                  <span className={`bl-text-${name} ${w === 'medium' ? 'bl-medium' : ''}`}>여행 정산 Billit 123</span>
                </div>
              </td>
              <td style={cell}>
                <code style={code}>{`${name} / ${w}`}</code>
                <br />
                <small>{t.$description}</small>
              </td>
              <td style={{ ...cell, ...code }}>
                {String(t['font-size'].$value)} / {String(t['font-weight'].$value)} / {String(t['line-height'].$value)} / {String(t['letter-spacing'].$value)}
              </td>
            </tr>
          )),
        )}
      </tbody>
    </table>
  )
}

export function SizeTable({ kind }: { kind: 'space' | 'radius' }) {
  const rows = flatten((kind === 'space' ? space : radius) as Record<string, unknown>)
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <tbody>
        {rows.map(({ path, token }) => (
          <tr key={path.join('.')}>
            <td style={cell}>
              {kind === 'space' ? (
                <span style={{ display: 'inline-block', height: 12, width: `max(1px, var(${cssVar(path)}))`, background: '#73CEFF' }} />
              ) : (
                <span style={{ display: 'inline-block', width: 48, height: 48, background: '#F1FAFF', border: '1px solid #73CEFF', borderRadius: `var(${cssVar(path)})` }} />
              )}
            </td>
            <td style={{ ...cell, ...code }}>{cssVar(path)}</td>
            <td style={{ ...cell, ...code }}>{String(token.$value)}</td>
            <td style={cell}>{token.$description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function EffectTable() {
  const rows = flatten(effect as Record<string, unknown>)
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <tbody>
        {rows.map(({ path, token }) => (
          <tr key={path.join('.')}>
            <td style={cell}>
              {path[0] === 'gradient' ? (
                <div className="sb-unstyled bl-root">
                  <span className="bl-text-heading-1 bl-gradient">이 여행방에서 사용할</span>
                </div>
              ) : (
                <span style={{ display: 'inline-block', width: 96, height: 48, borderRadius: 14, background: path[1] === 'inner-glow' ? '#4C9BC5' : '#fff', boxShadow: `var(${cssVar(path)})` }} />
              )}
            </td>
            <td style={{ ...cell, ...code }}>{cssVar(path)}</td>
            <td style={cell}>{token.$description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
