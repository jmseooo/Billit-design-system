import type { Preview } from '@storybook/react-vite'
import '../build/css/tokens.css'
import '../src/styles/fonts.css'
import '../src/styles/components.css'

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: { expanded: true },
    a11y: { test: 'error' },
  },
  decorators: [
    (Story, ctx) =>
      ctx.parameters.layout === 'fullscreen' ? (
        <div className="bl-root" style={{ width: 375 }}>
          <Story />
        </div>
      ) : (
        <div className="bl-root" style={{ width: 375, padding: 24, background: 'var(--billit-color-bg-page)' }}>
          <Story />
        </div>
      ),
  ],
}
export default preview
