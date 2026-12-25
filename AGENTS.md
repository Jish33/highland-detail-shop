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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Shop facts (phone, address, booking link, socials) live in `src/lib/site.ts` and opening hours in `src/lib/hours.ts`; pages read them from there. Why: one edit updates every page.
- Media files live in the repo and are served by plain path: photos in `public/images/` (listed in `src/lib/photo-files.ts`, sizes in `src/lib/photo-sizes.ts`, rendered with `<Photo name=... />`), videos in `public/videos/`, 3D models in `public/models/`; lowercase file names, each file under 10 MB, no CDN pointers. Why: the site is also hosted outside Lovable, where CDN asset addresses do not resolve.
- Shared site pieces (header, footer, page hero, buttons) live in `src/components/site/`; the header and footer wrap `<Outlet />` in `__root.tsx`.
- Route paths match the old site's (`/about-us`, `/contact-us`, `/ceramic-coating/aftercare-instructions`). Why: existing links and search results keep working.
- The coating demonstration uses three.js and React Three Fiber with the `3d-game` skill; read that skill before rendering or performance changes, small fixes included. Keep the scene lazy-loaded behind `ClientOnly` and model files in `public/models/`. Why: prevents server-rendering errors and preserves the 3D rendering checks.
- Web fonts are self-hosted in `src/assets/fonts/` and declared with `@font-face` in `src/styles.css`, not linked from the root head. Why: projects attaching this design system inherit the stylesheet but not the preview head.

- The Contact coating helper uses a reusable callback-driven CoatingHelper; shop-specific Gateway and enquiry handlers stay in src/lib/coating-helper.server.ts and src/lib/coating-enquiry.functions.ts and never ship through the library barrel. Keep the grounding in sync with service and aftercare pages; never expose saved enquiries publicly. Why: attached libraries can reuse the surface without inheriting this shop’s credentials or leads.
