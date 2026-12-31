# Jack Etzion — personal site

Portfolio and resume site with an AI Digital Twin that answers questions about
Jack's career in the first person, and a role-fit check for recruiters.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

`.env` must define `OPENROUTER_API_KEY`.

## Edit content

Open `/admin` (Sveltia CMS) and sign in with a GitHub token that has read and
write access to this repo's contents. Saving commits to `main`; the change is
live after the next deploy. The repo is public, so saved text is too.

To edit locally, run `npm run dev`, open `/admin` in Chrome, and choose
"Work with Local Repository".

The content is JSON in `src/content/`. Pages, share images, and the Twin's
system prompt all read from it through `src/content/site.ts`.

See `CLAUDE.md` for architecture and `tutorial.md` for a walkthrough.
