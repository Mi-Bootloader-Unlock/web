import { prerender } from 'react-dom/static'
import App from './App.jsx'

// Used only at build time (scripts/prerender.mjs) to turn the homepage into plain HTML.
export async function render() {
  const { prelude } = await prerender(<App />)
  return await new Response(prelude).text()
}
