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

## Architecture decisions
- Keep route-provider calls behind the server-side route function and its configurable endpoint so provider traffic stays off browsers and can be replaced safely.
- Resolve a route index and its route together through `selectRoute`; use that choice for planner math, trip persistence, maps, and return links so alternatives do not drift between screens.
