<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Prototype architecture
- Keep demo event, ticket, profile and role state in the shared React provider for the current session; the prototype intentionally has no persistence or external services.
- Keep booking and approval transitions in browser-safe pure functions so capacity and publication rules can be tested independently.
- Keep discovery filtering in a browser-safe pure function shared by the page and tests; derive weekend matching from event dates rather than event identifiers.
- Use file routes for discovery, ticket wallet, profiles, event details and each management screen so demo navigation has stable URLs.
- Use shared English/Arabic text selection and a shell direction attribute so all views mirror together.
- Load Leaflet only through a hydration-gated lazy map module; it needs browser DOM globals and must not execute during SSR.
- Store fictional venue positions with each event, including proposals, and use key-free OpenStreetMap raster tiles with attribution; no geocoding or external credentials are needed for the demo.
- Serve Vercel-portable event photographs from committed `public/images/events` WebP exports while retaining the original CDN pointers; Lovable-only relative asset endpoints cannot resolve on external hosts.
