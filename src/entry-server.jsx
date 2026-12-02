import { renderToString } from 'react-dom/server'
import App from './App'

export function render(year) {
  return renderToString(<App initialYear={year} />)
}
