import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import AppRoutes from './App'
import { LangProvider } from './lib/i18n'
import { seoRoutes, headTags } from './lib/seo'
import { getPosts } from './lib/posts'

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <LangProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </LangProvider>
    </StrictMode>,
  )
}

export { seoRoutes, headTags, getPosts }
