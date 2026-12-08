# Artic Ladies website

A bilingual Vite and TypeScript website for Artic Ladies. The people and copy are drafts for the group to review. Portraits and footage are placeholders until approved media is provided.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm:

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Run `npm run build` to type-check and create a static site in `dist/`; `npm run preview` serves that build locally. For a repository subpath, test with `BASE_PATH=/repository-name/ npm run build`, then run `BASE_PATH=/repository-name/ npm run preview` and open the matching subpath. On a root domain use `BASE_PATH=/`.

The Home, Meet, Watch, Join and Book pages have separate HTML files, so direct links and refreshes work on static hosting. Language is carried in the URL (`?lang=no` for Norwegian); English is the default.

## Update content and media

- `src/content.ts`: group photo, member details and approved videos, including both languages. Every portrait needs a meaningful `portraitAlt` in English and Norwegian. Optional profile fields can be left out.
- `src/main.ts`: general page copy and translations in the `en` and `no` objects. Ask each member to approve their name and bio before publication.
- `src/settings.ts`: the Basin form endpoint and optional **public** contact details. Leave public details blank unless their owner approves publication.

Keep original photos and videos in the separate `articladies-media` folder outside the repository. The ignore rules also exclude common photo and video formats inside the repository, except for the three selected clips and their posters. New media stays out of Git unless explicitly allowed in `.gitignore` after approval. Ignore rules do not remove files already tracked.

For approved images, use paths like `/media/adria.jpg` in `src/content.ts`; paths are adjusted for a GitHub Pages subpath. Use descriptive alt text, not a filename. Add approved web-ready MP4s and posters either in `public/media/` when small enough and explicitly allowed in `.gitignore`, or on an approved media host. Add their URLs, English and Norwegian titles and descriptions, and choreography credit to `clips`. Supply a caption track when speech or meaningful audio needs one. Videos use controls, poster images and `preload="none"`; they do not autoplay.

Only publish photographs, footage and music after securing the necessary permissions. GitHub Pages has site and bandwidth limits; don't commit large original footage.

## Connect both enquiry forms

The forms are intentionally disabled until the endpoint is configured. No notification email or phone number is published by default.

1. Create a **free Basin Form Backend** form at [usebasin.com](https://usebasin.com/) and copy its endpoint, which looks like `https://usebasin.com/f/…`.
2. Set `basinEndpoint` in `src/settings.ts` to that URL. This is a public endpoint, not a secret. Do not put credentials, API keys or passwords in website code.
3. In Basin, open the form's **Emails** settings and set the notification recipient to the agreed test email. Verify the address using Basin's email. Both website forms share this endpoint and include an `enquiry_type` field.
4. Enable and review Basin's basic spam filtering. Check the spam folder for false positives. Do not enable a separate CAPTCHA provider without approval.
5. Test both forms with non-sensitive test data and confirm the email arrives. Test a failed request and ensure the message remains available for retry. A website success message means only that Basin accepted the request for processing, not that an email was delivered.
6. To switch to Adria later, change the recipient in the same Basin form's email settings and verify the new address. Public contact details are separate and do not control notifications.

Review Basin's [privacy policy](https://usebasin.com/privacy), [GDPR information and subprocessors](https://usebasin.com/gdpr) and data processing terms before publishing. Basin's free tier currently retains submissions for 30 days and has a monthly limit. Monitor the dashboard and recipient inbox; spam filtering, limits, and email delivery are not guarantees.

## GitHub Pages

Confirm the planned use complies with [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), including its restrictions on sites primarily facilitating commercial transactions. Set up a GitHub repository, enable GitHub Pages with **GitHub Actions** as the source, then manually run the **Publish website** workflow. It does not deploy automatically.

The workflow uses `/repository-name/` for a project site, or `/` for `owner.github.io`. To override it, set the repository Actions variable `BASE_PATH` to a leading and trailing slash path, for example `/` for a custom domain. After deployment, test direct links to each page and both languages.

For a future custom `.no` domain, verify the domain with GitHub first, add it in Pages settings, configure DNS with the domain provider according to [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), set `BASE_PATH` to `/`, rebuild and enable HTTPS when available. Domain registration has a separate cost.
