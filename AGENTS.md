<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Gallery pages (/works, /works/$category) are driven by the `galleries` list in src/content/artworks.ts and share the Gallery component with the homepage — so one artwork list controls every page.
- Keep artist biography on the dedicated /about route using centralized artist content and shared gallery navigation, so the homepage stays focused on artwork and contact.
- Serve the latest verified editorial portfolio PDF through a lovable-assets pointer; the Contact link downloads the prepared document without regenerating it on demand or introducing backend dependencies or large repository files.
- Use the owner's chosen FormSubmit relay for contact messages, with shared input validation and honest submission status; do not add storage or server dependencies for this form.
- Homepage category tabs show every work in that discipline; only SELECTED uses the curated featured sample. Why: owner wants one unified gallery page.
