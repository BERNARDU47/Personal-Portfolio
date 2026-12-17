# Frontend Portfolio —  Site Suite

Frontend-only project. HTML, CSS, vanilla JS, Bootstrap 5. No build step.

## Run

🔗 **[Live (GitHub Pages)](https://bernardu47.github.io/Frontend-Portfolio/)**

## Security notes

- Frontend-only. No real authentication, payments, or data storage beyond `localStorage` (sites 4+).
- All UI (contact form, and any future auth/cart/admin) is labeled in the interface.
- No secrets, API keys, or tokens exist anywhere in the codebase.
- User-controlled text is rendered with `textContent` / DOM APIs — never `innerHTML`.
- External links use `rel="noopener noreferrer"`.
- A restrictive Content-Security-Policy meta tag limits remote resources to the Bootstrap/Google Fonts CDNs.

## License


# Replace fictional details before any real use.

1. Final Scope Restated

In scope (Site 1 only)

A single-page personal portfolio for a fictional frontend developer, built with semantic HTML5, mobile-first CSS3, Bootstrap 5 (CDN), and vanilla ES6+ JavaScript. Runs by opening index.html directly or serving as a static file. No build step.

Sections: hero, about, skills, projects (filterable), contact form (client-side validation, UX simulation only — no submission backend), footer.

Out of scope (Site 1)

No backend, no email sending, no real form submission.
No analytics, no cookies, no tracking.
No JS framework, no bundler.
No real personal data — all content is fictional demo content.
