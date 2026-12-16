// Build-time entry: renders <App /> to static HTML so crawlers and
// link-preview bots (which don't run JavaScript) see real content.
// Used by scripts/prerender.js; never shipped to the browser.
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export function render() {
  return renderToString(<App />);
}
