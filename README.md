# React + Vite

## Team publishing dashboard

Open `/publisher/` on the Netlify deployment your administrator shares. Sign in
with your invited email, paste the article and enter its title. Category, author,
publication date, hero image and image description are optional. Use `Preview` to
check the layout. `Publish article` commits both the article
and image together and shows the GitHub commit link. Check the Netlify build for
deployment status and then open the article in Insights.

Paragraphs, headings, and numbered or bulleted lists are supported. The editor
accepts plain text and recognizes matching headings on paste from apps like Word.
Use `##` for headings, `###` for subheadings, and `-` or `1.` for list items
when entering formatting in the editor. If you leave the excerpt empty, the
dashboard uses the first paragraph verbatim. Reading time is estimated at 200
words per minute. Hero images up to 4 MiB upload as supplied. For larger PNG or
JPEG images up to 25 MiB, the browser creates a smaller WebP and shows it in the
preview. Other large images need to be resized before upload.

### Import several articles

Choose **Import PDF or ZIP** and upload a PDF containing selectable text or a ZIP
with PDFs and their image files. ZIP images are paired by a unique match to the
article title or supplied slug, with optional numbering at the start of the
image filename. The ZeGenX batch format preserves supplied SEO titles, meta
descriptions, and suggested URL slugs as article settings.

The dashboard
suggests article breaks using PDF bookmarks and prominent headings, then offers
images from each article's page range. Review the drafts before publishing. If a
break is incorrect, enter the correct starting page numbers or put the cursor
on the next article's title and select **Split at cursor**. The image selector
lets you choose another extracted image, upload a replacement, or omit the image.
Scanned PDFs require text extraction before import. Review tables and complex
multi-column layouts against the source because PDF reading order can vary.

Select **Publish selected** and keep the page open while it submits the
articles. Each article and its image use one GitHub commit. A failed article
does not prevent the remaining articles from being attempted. Check GitHub
before retrying an unconfirmed result.

### Review publishing history

Choose **Audit log** and select a date. The log uses India Standard Time and
shows counts and individual results for dashboard requests on the configured
branch. Committed entries have a GitHub commit link. Check Netlify for the
website build outcome. Requests that never reached the publishing function and
past activity before the audit log was installed do not appear.

### Administrator setup

1. Deploy a GitHub test branch containing the dashboard and the JSON integration
   using the existing Netlify project. Use Node.js 22.12 or later for the Identity
   library and a Node.js version that satisfies Vite's requirements. Use the site's
   existing `npm run build` command and `dist` publish directory. Verify the dashboard
   opens at `/publisher/` on that deployment.
2. Enable Netlify Identity and set registration to **Invite only**. Invite each
   employee who should publish and assign the `blog-publisher` role in their
   Identity user details. Share the deployment's dashboard link. Employees sign
   in with their own accounts and any new role takes effect after re-signing in.
3. In Netlify, set `BLOG_PUBLISH_GITHUB_TOKEN` as a secret environment variable
   scoped to **Functions**, and set `BLOG_PUBLISH_BRANCH` to the target GitHub test
   branch. Use a fine-grained GitHub token restricted to `ZegenX`, with
   **Contents: Read and write**. Set these variables for the intended deployment
   context. The function sends writes only to `Amar-Chaudhary2002/ZegenX`. Confirm
   the test branch publish and Netlify build before enabling production publishing.
4. The publishing function uses the project's Netlify Blobs store
   `blog-publishing-audit`. Test one dashboard attempt and open **Audit log**
   on the preview before enabling this version in production.

The Python CLI is still available for articles already prepared as JSON.
Run the dashboard checks with `node --test scripts/test_dashboard.mjs`.

## Publish a ZeGenX article

Use Python 3.10 or newer. From this repository, copy `.env.example` to `.env` and
set `GITHUB_TOKEN` locally to a fine-grained GitHub token restricted to `ZegenX`
with **Contents: Read and write**. Set `GITHUB_BRANCH` to the branch containing
the JSON integration. For the first publish, use a remote test branch and review
the resulting changes in a pull request.

Prepare one UTF-8 JSON object using the supplied article text and metadata.

- Required fields are `title`, `read` (for example, `5 min`), `excerpt`, and `content`.
  `tag`, `author`, `date` (display label), and `datePublished` (`YYYY-MM-DD`) are optional.
- Omit `slug` to derive it from the title, or provide a unique slug using lowercase
  ASCII letters, digits and single hyphens. Optional metadata includes `metaTitle`,
  `metaDescription`, `dateModified` (`YYYY-MM-DD`), `featured` and `indexable`.
- `content` is a non-empty array of objects. `h2`, `h3`, `p` and `quote` take
  `text`. `ul` and `ol` take `items` (strings). `faq` takes `items` (objects with
  `q` and `a`). `image` takes `src` and `alt`. `cta` takes `heading`, `text`,
  `buttonText` and a site-relative `buttonLink` such as `/contact`.
- To upload a hero image, pass `--hero`. The default URL is
  `/blogs/<slug>.<extension>`. To reuse a hero or set an explicit upload filename,
  provide `img` as a `/blogs/<filename>` URL. `imgAlt` is optional. Inline image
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
