# Mind & Muscle Fitness Studio

A mobile-first website for a gym on Roever School Road in Perambalur, Tamil Nadu. Visitors can compare 13 training programs, view member progress and prepare an enquiry in WhatsApp.

**[Open client preview](https://muralisugumar.github.io/mind-and-muscle-perambalur/)** · [Current production site](https://mindandmuscle.in/) · [Credits and licences](CREDITS.md)

Designed and developed by [Murali Sugumar](https://muralisugumar.com/).

## Client review

- [Programs](https://muralisugumar.github.io/mind-and-muscle-perambalur/programs.html) — filter by goal and check the program descriptions.
- [Personal training](https://muralisugumar.github.io/mind-and-muscle-perambalur/personal-training.html) — review coaching information and open the member gallery.
- [Contact](https://muralisugumar.github.io/mind-and-muscle-perambalur/contact.html) — check the address, opening hours and enquiry topics.

The preview is public. WhatsApp, phone, email and diet chart links lead to real destinations. To test a message, review the draft without sending it.

## Local development

Use Python 3 from the repository root. There are no packages to install or build steps.

```sh
python3 -m http.server 8177 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8177/). This server serves static files and does not process Apache redirects.

## Project map

| Path | Purpose |
| --- | --- |
| index.html, about.html | Homepage, first visit FAQ and studio story |
| programs.html, personal-training.html | Filterable directory, coaching and photo lightbox |
| contact.html | Membership enquiries, hours and directions |
| blog.html, workouts-for-busy-professionals.html | Fitness blog and article |
| privacy-policy.html, terms-and-conditions.html | Website and data practices |
| cancellation-refund-policy.html, fitness-disclaimer.html | Membership requests and exercise guidance |
| assets/css, assets/js | Shared styles, menu, motion, filters and gallery |
| assets/images, assets/fonts | WebP photos, logo and local font |
| .htaccess, robots.txt, sitemap.xml | Production redirects and crawl settings |

## Maintenance

The HTML files are independent. Update shared navigation, contact details and structured data consistently across pages. Keep image filenames case-sensitive. For new programs, update the visible cards, filter categories, WhatsApp text and JSON-LD list together. Add new pages to the sitemap. Check narrow screens, keyboard controls, reduced motion, gallery navigation and links before publishing.

## Publish a preview update

Commit and push changes to main first. With Git, Python 3 and write access to origin, run the following from the repository root.

```sh
sh scripts/publish-preview.sh
```

The script publishes committed files to gh-pages without rewriting branch history. GitHub Pages serves that branch from the root. The preview uses noindex, production canonical URLs and preview-specific social metadata. Changes to main alone do not deploy. No production DNS changes are required.

## Production handoff

Confirm opening hours, trainer details, gallery permissions and policy wording with the studio. Use the main branch for the production domain. Deploy HTML, assets, licences, robots.txt and sitemap.xml at the domain root. Review .htaccess against existing host rules before enabling Apache redirects. On other hosts configure equivalent redirects. Verify HTTPS, legacy URLs, contact links and the sitemap in Search Console after launch.
