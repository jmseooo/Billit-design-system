// 폰트는 라이브러리 CSS에 넣지 않고 dist/fonts 로 복사 → 사용처에서 '@billit/design-system/fonts.css' 를 선택적으로 import
import { cpSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'

mkdirSync('dist/fonts', { recursive: true })
cpSync('src/fonts', 'dist/fonts', { recursive: true })
writeFileSync('dist/fonts.css', readFileSync('src/styles/fonts.css', 'utf8').replaceAll('../fonts/', './fonts/'))
