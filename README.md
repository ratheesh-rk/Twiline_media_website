# Twiline Media website

Static site (HTML, CSS, JS). Nothing to build: open `index.html` through a local server, or deploy the folder to Vercel.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `work.html` | Portfolio grid with filters |
| `project.html?p=<slug>` | Case study (one template for every project) |
| `about.html` | Story, team, values, how we work remotely |
| `contact.html` | Brief form, booking, direct contacts |
| `privacy.html` | Privacy policy |
| `404.html` | Not-found page (Vercel uses it automatically) |

## Editing content — `js/content.js`
Everything that changes often lives in this one file:

- **config**: email, WhatsApp, booking link, form key, Google Analytics ID, social links
- **projects**: portfolio items and their case studies
- **team**: people on the About page and the home preview
- **testimonials**: hidden until you add at least one real quote

Items marked `sample: true` are placeholders and show a "Sample" tag. Replace them with real content and delete the `sample` line before launch.

### Switching things on
- **Booking link**: set `bookingUrl` (Calendly or Cal.com). Every "Book a call" button then opens it.
- **Contact form**: get a free access key at web3forms.com and set `web3formsKey`. Without a key, the form opens the visitor's email app with the brief already filled in.
- **Analytics**: set `gaId` (for example `G-XXXXXXXXXX`). Visitors are asked for cookie consent before anything loads.
- **Social links**: set `linkedin` and `instagram` to show them in the footer.

### Adding a project image
Add two WebP files to `assets/img/photos/`, a large one (about 1400 px wide) and a small one (about 720 px) named `name-sm.webp`. Then set `image: 'assets/img/photos/name'` with no extension.

## Deploy
`vercel.json` sets caching and security headers. `.vercelignore` keeps the old `v1/` backup and unused files out of the deploy.
If you move to a custom domain, update the `https://twiline-media.vercel.app/` URLs in the page `<head>` tags and in `sitemap.xml` and `robots.txt`.
