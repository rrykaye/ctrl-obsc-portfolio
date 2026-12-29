import { createRoot } from 'react-dom/client'
import './styles/index.css'
import './styles/light-theme.css'
import App from './App.jsx'

const root = createRoot(document.getElementById('root'))

// Keep the preview's fragment links independent of HashRouter.
if (import.meta.env.DEV && new URLSearchParams(location.search).has('preview')) {
  import('./DesignPreview.jsx').then(({ default: DesignPreview }) => {
    root.render(<DesignPreview />)
  })
} else {
  root.render(<App />)
}
