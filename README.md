# React + Vite

## Publish a ZeGenX article

Use Python 3.10 or newer. From this repository, copy `.env.example` to `.env` and
set `GITHUB_TOKEN` locally to a fine-grained GitHub token restricted to `ZegenX`
with **Contents: Read and write**. Set `GITHUB_BRANCH` to the branch containing
the JSON integration. For the first publish, use a remote test branch and review
the resulting changes in a pull request.

Prepare one UTF-8 JSON object using the supplied article text and metadata.

- Required fields are `title`, `tag`, `date` (display label), `datePublished`
  (`YYYY-MM-DD`), `read` (for example, `5 min`), `excerpt`, `author`, and `content`.
- Omit `slug` to derive it from the title, or provide a unique slug using lowercase
  ASCII letters, digits and single hyphens. Optional metadata includes `metaTitle`,
  `metaDescription`, `dateModified` (`YYYY-MM-DD`), `featured` and `indexable`.
- `content` is a non-empty array of objects. `h2`, `h3`, `p` and `quote` take
  `text`. `ul` and `ol` take `items` (strings). `faq` takes `items` (objects with
  `q` and `a`). `image` takes `src` and `alt`. `cta` takes `heading`, `text`,
  `buttonText` and a site-relative `buttonLink` such as `/contact`.
- To upload a hero image, supply `imgAlt` and pass `--hero`. The default URL is
  `/blogs/<slug>.<extension>`. To reuse a hero or set an explicit upload filename,
  provide `img` as a `/blogs/<filename>` URL and include `imgAlt`. Inline image
  URLs use the same format and must resolve to a file on the target branch or
  match the hero uploaded with this article. Supported formats are PNG, JPEG, GIF,
  WebP and AVIF. Local uploads are limited to 10 MiB.

`article.json` below is the file you supply. Omit `--hero` when there is no upload.

```powershell
python scripts/publish_blog.py article.json --hero path/to/hero.webp --validate-only
python scripts/publish_blog.py article.json --hero path/to/hero.webp
python -m unittest discover -s scripts
```

Local validation needs no token. Publishing checks for existing slugs and referenced
images on the target branch, then writes the article and any uploaded hero in
one commit. The script prints the commit URL. Check Netlify for the deployment
result and verify the article in **Insights → View more** and at
`/insights/<slug>`. The site uses `public/_redirects` for direct URL routing.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
