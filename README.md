# SSTG TECH

A static, seven-page website for Smart Services Tech Group in Coimbatore. The project uses HTML, CSS and vanilla JavaScript.

## Preview

1. Extract the ZIP and open the SSTG-Tech folder.
2. Open index.html in a modern browser. Keep the files together.
3. To preview through a local server on Windows, open a terminal in that folder, run `py -m http.server 8000` and visit http://localhost:8000/. Press Ctrl+C to stop.

No npm installation, database, API key or build step is required. The font and artwork are included. WhatsApp needs an internet connection, and phone or email links need a suitable app.

## Files and edits

- index.html contains the home page and the main interactive illustration.
- services.html has the website, Android and technical support sections.
- about.html introduces the team and its approach.
- contact.html and join-our-team.html contain the enquiry and student application forms.
- client-privacy-policy.html and team-privacy-policy.html contain the policy text. The client policy reflects local font hosting.
- 404.html is the not-found page. It is served for any missing URL with a real 404 status. Its links are relative so it also opens directly from disk; on the web a tiny inline script adds `<base href="/">` so CSS, images and links still resolve from the site root on deep paths like `/foo/bar`.
- style.css controls the theme, typography, layout, responsive views and animation.
- script.js controls the mobile menu, motion preference, service selection, validation and WhatsApp drafts.
- assets/ contains the SVG mark, original rendered WebP layers and service illustrations, `og-image.png` (1200×630 social share image), plus the Inter variable font embedded in font.css and its license.
- robots.txt and sitemap.xml tell search engines which pages to index.
- wrangler.jsonc and .assetsignore configure Cloudflare Workers static hosting.
- tools/set-domain.js applies a domain to every SEO tag, the sitemap and robots.txt.

Each page includes its own header and footer so links work directly from disk. When changing shared details, update all HTML pages. To change the WhatsApp number also update script.js. Search for 918220732684 and +91 82207 32684. The visible email uses a wbr tag before the @ sign for clean wrapping.

## Animation

The hero uses separately rendered 3D layers with CSS perspective, floating cubes and pointer motion. The illustration uses no external 3D engine. The site respects the system reduced-motion preference and turns the animation off for visitors who prefer reduced motion.

## Forms

Both forms create a prefilled message for the business WhatsApp number. The visitor reviews and sends it in WhatsApp. If a new tab is blocked, use the link that appears below the button. The website has no submission database or email delivery service. Never request passwords or sensitive ID documents in these forms.

## SEO and Google Search Console

Every indexable page (all seven pages except 404.html) has:

- its own `<title>` and meta description;
- canonical URL using the clean URL form (`/about`, `/services`, …);
- Open Graph and Twitter Card tags for link sharing, with `assets/og-image.png`;
- Open Graph type `article` on the two privacy policy pages.

In addition:

- `index.html` has the Google Search Console verification meta tag (`google-site-verification`) and `LocalBusiness` JSON-LD structured data.
- `robots.txt` allows crawling and points to `sitemap.xml`.
- `sitemap.xml` lists the seven indexable pages.
- `404.html` has `<meta name="robots" content="noindex">` and is not in the sitemap.

Search Console setup (one time):

1. Deploy the site (see Publishing).
2. Open Google Search Console → Add property → URL prefix → `https://sstg-tech.smartservicestechgroupsstg.workers.dev/` and confirm with the existing HTML tag on the home page (or the HTML file method if you prefer).
3. Sitemaps → submit `https://sstg-tech.smartservicestechgroupsstg.workers.dev/sitemap.xml`.
4. Use URL Inspection → Request indexing for the important pages if they are not indexed yet.

The verification meta tag and the domain URLs are already set for `https://sstg-tech.smartservicestechgroupsstg.workers.dev`. If the site moves to a custom domain, update the Search Console property and submit the new sitemap there.

## Domain setup (when you have a domain)

You do not need to edit any HTML by hand. From this folder run:

```powershell
node tools/set-domain.js https://yourdomain.com
```

That one command updates everything domain-related:

| What | Where |
|---|---|
| `<link rel="canonical">` | every page, pointing at that page's own URL |
| `og:url` | every page |
| `og:image` + `og:image:alt` | absolute URL (`https://yourdomain.com/assets/og-image.png`) |
| `twitter:image` | every page |
| JSON-LD `url`, `image`, `logo` | Home page |
| `sitemap.xml` | created/updated — 7 indexable pages (404 is excluded) |
| `robots.txt` | adds `Sitemap: https://yourdomain.com/sitemap.xml` |

Options:

- `node tools/set-domain.js yourdomain.com` — `https://` is added automatically; `www.` is kept if you type it, so decide which one is your main address.
- `--cname` — also writes a `CNAME` file (hostname only) for GitHub Pages custom domains.
- `--dry-run` — shows which files would change without writing them.
- `https://user.github.io/sstg-tech` (a path) works for GitHub Pages project sites.

Canonical URLs use the **clean URL** form (`/about`, `/services`, …), matching Cloudflare Workers static assets routing (`html_handling: auto-trailing-slash` in `wrangler.jsonc`): `/about.html` answers with a `307` redirect to `/about`. Internal `<a href="about.html">`-style links still work everywhere (they redirect to the clean URL on Cloudflare and open directly when double-clicking the files locally). Clean URLs are also supported by GitHub Pages, Netlify and Cloudflare Pages.

Safe to re-run: managed tags are replaced, never duplicated. Buying a different domain later? Run it again with the new domain and every URL moves over.

## Publishing (Cloudflare Workers)

The site is set up for Cloudflare Workers static assets through `wrangler.jsonc`:

- Worker name: **`sstg-tech`** — the same Worker as the current live site, so deploying updates `https://sstg-tech.smartservicestechgroupsstg.workers.dev`.
- `assets.directory: "."` uploads this folder; `html_handling: "auto-trailing-slash"` gives clean URLs; `not_found_handling: "404-page"` serves `404.html` with a real 404 status for unknown paths.
- `.assetsignore` keeps `.git`, `tools/`, `README.md`, `wrangler.jsonc` and other non-public files off the public site.

Deploy from this folder:

```powershell
# first time on this computer: log in to the Cloudflare account that owns sstg-tech
npx wrangler login

# upload the new site (replaces the old files in the same Worker)
npx wrangler deploy
```

Notes:

- If you deploy from a **different Cloudflare account** or want a separate Worker, change `"name"` in `wrangler.jsonc` first and run `node tools/set-domain.js <new-domain>` so canonical URLs, the sitemap and robots.txt point to the new address.
- After deploying, hard-refresh the site and check `/some-missing-page` to confirm the new 404 page appears.
- The README does not need to be published; `.assetsignore` excludes it automatically with Wrangler.
- Any static web host works too: upload the HTML, CSS, JS, `robots.txt`, `sitemap.xml`, `404.html` and `assets/` folder together, with `index.html` at the document root.

Before launch, review both policies and confirm the contact details and student terms with SSTG TECH.

Reference site supplied for this redesign  
https://sstg-tech.smartservicestechgroupsstg.workers.dev/
