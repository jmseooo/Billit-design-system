// tokens/*.json (W3C DTCG 형식) → build/css/tokens.css, build/ts/tokens.js(.d.ts)
import StyleDictionary from 'style-dictionary'

// DTCG gradient 토큰 → CSS linear-gradient (왼쪽→오른쪽, Figma text_gr 방향)
StyleDictionary.registerTransform({
  name: 'billit/gradient/css',
  type: 'value',
  transitive: true,
  filter: (token) => (token.$type ?? token.type) === 'gradient',
  transform: (token) => {
    const stops = token.$value ?? token.value
    return `linear-gradient(90deg, ${stops.map((s) => `${s.color} ${s.position * 100}%`).join(', ')})`
  },
})

const sd = new StyleDictionary({
  source: ['tokens/**/*.json'],
  usesDtcg: true,
  log: { verbosity: 'default' },
  platforms: {
    css: {
      transforms: [...StyleDictionary.hooks.transformGroups.css, 'billit/gradient/css'],
      prefix: 'billit',
      buildPath: 'build/css/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: { outputReferences: (token) => (token.$type ?? token.type) !== 'gradient' },
        },
      ],
    },
    ts: {
      transforms: [...StyleDictionary.hooks.transformGroups.js, 'billit/gradient/css'],
      buildPath: 'build/ts/',
      files: [
        { destination: 'tokens.js', format: 'javascript/es6' },
        { destination: 'tokens.d.ts', format: 'typescript/es6-declarations' },
      ],
    },
  },
})

await sd.buildAllPlatforms()
