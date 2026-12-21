# RMA Portfolio

A responsive Next.js portfolio for Rao Muhammad Amaan, with a custom interactive globe, terminal, project browser and writing pages.

## Run locally

Install Node.js 20 or newer, then run

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` and `npm start`. Run `npm run typecheck` to check TypeScript.

## Update content

- Edit `resume.json` for the core résumé, skills, experiences and credentials.
- Edit `lib/content.ts` for project categories, contributions, additional projects from the brief, articles and public profile settings. Keep the entries in `projectDetails` in the same order as the résumé projects.
- Set `repo` and `demo` on a project when public links are available.
- Put an approved portrait in `public/` and set `profile.portrait` to its path, such as `/portrait.jpg`. The globe is shown until a portrait is supplied.
- Put credential images in `public/` and add entries to `credentialDetails` with the exact credential title as the key. Each entry accepts `image`, `issued` and `verification`.
- Set `profile.email`, `profile.linkedin` and `profile.github` only when ready to publish them. The contact form opens an email draft when an email is configured. Otherwise it copies a draft locally.
- Review the starter articles in `articles` before publishing them. Their content is editorial starter material.

The site has no public editing interface. Changes are made in the source files and published through your deployment process. The original résumé includes a private email address. Keep that source file private if sharing the repository publicly, or remove the address from it before publishing the repository.

## Structure

- `app/` contains pages and global styles.
- `components/` contains the navigation, terminal, globe, project browser and reusable UI.
- `lib/content.ts` combines résumé data with portfolio-specific content.

The globe uses a lightweight canvas projection. Motion respects the system reduced-motion preference.
