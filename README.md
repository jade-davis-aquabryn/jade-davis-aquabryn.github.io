# Aquabryn Consulting — BILL30 Website

Static, dependency-free website for Aquabryn Consulting. The inquiry form is
intentionally a client-side email-draft helper: it does not submit to a server,
save customer information, or put form values into a URL. The form remains
disabled until its JavaScript safeguards initialize successfully.

## Local preview

From the repository root, run:

```sh
python3 -m http.server 8765
```

Open <http://localhost:8765/>. A local static server does not process Cloudflare
Pages `_headers`; verify response headers on a Cloudflare Pages preview before
approving a release.

## Cloudflare Pages preview configuration

1. In Cloudflare Pages, connect this GitHub repository and set the production
   branch to `main`. Do not bind `aquabryn.com`, change DNS, or change `CNAME`
   for this review.
2. Use no framework, leave the build command empty, and set the build output
   directory to `.` (the repository root). There is no package installation or
   build step.
3. Use a non-production branch preview for review. Do not merge this branch,
   promote a preview, or enable a production deployment without explicit
   human approval.
4. Confirm the preview serves `_headers` and applies the expected response
   headers to HTML, CSS, JavaScript and error responses. Cloudflare Pages
   applies `_headers` to static asset responses; it does not apply these rules
   to Pages Functions responses.
5. Before any future custom-domain configuration, review the existing DNS and
   domain setup separately. The `CNAME` file is preserved and is not a DNS
   change mechanism for this project.

## Security headers

`_headers` configures a restrictive Content Security Policy, clickjacking and
MIME-sniffing protections, a no-referrer policy, limited browser permissions
and HSTS. Review the policy whenever an external asset, script, style, form
destination or integration is added. HSTS uses `includeSubDomains`; verify all
subdomains are HTTPS-capable before attaching a domain or broadening rollout.
Do not add `preload` without a separate domain-wide readiness review.

## Inquiry and privacy safeguards

- Only full name, ZIP code, preferred contact method, the matching email address
  or phone number, and explicit contact consent are required. Qualification
  questions are optional.
- The form uses `method="dialog"` and starts with its controls disabled. JavaScript
  removes the query string, installs the validation and email-draft handler, and
  only then enables the form. If JavaScript is unavailable or initialization
  fails, the controls remain disabled; native form submission does not navigate
  or add fields to a GET query, and visitors can contact Aquabryn directly.
- Submitting prepares the request text in a read-only field and opens a blank
  email addressed to Aquabryn. The visitor copies the text into the draft and
  chooses whether to send it. Personal details are not placed in the page URL
  or mailto URI. No request is sent by the website.
- The script accepts only short, allowlisted campaign/referral identifier
  parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`,
  `utm_term`, `ref`, `referral_id`) with alphanumeric, underscore or hyphen
  values. It keeps these identifiers in memory only, removes the query string
  from the visible URL, carries valid identifiers only on same-site contact
  links, and includes them in the prepared email text. Use opaque, non-personal
  identifiers only. There are no analytics, tracking cookies, browser storage,
  or third-party tracking scripts.
- Never ask visitors to upload bills or provide utility account numbers,
  passwords or payment details.

### Future secure intake integration

No intake endpoint or customer-data backend is configured. Do not connect a
service until Aquabryn approves the provider and security design, including
transport protection, access controls, retention/deletion, consent language,
incident handling, spam controls and applicable privacy disclosures. Then
update the form handler, Content Security Policy `connect-src`/`form-action`,
privacy notice, and tests together. Do not put credentials in this static
repository; use the approved platform's secret management for any server-side
integration. The form's `data-intake-mode="email-draft"` marker and submit
handler in `assets/js/main.js` are the current adapter boundary; keep the
validation and consent checks ahead of any approved adapter.

## Release checks

- `node --check assets/js/main.js` — JavaScript syntax.
- Check all eight HTML pages for valid structure, accessible labels, unique IDs,
  working internal links, and exactly one page-level `h1`.
- Validate `sitemap.xml` as XML and verify `robots.txt` references it.
- Test the contact form with JavaScript enabled, disabled, and blocked/failed:
  no personal information may enter a GET query, browser storage, analytics
  request or unapproved backend. Confirm contact-method validation, consent,
  optional qualification fields and the blank mailto handoff.
- Test keyboard-only use, screen-reader names/status, focus visibility,
  reduced-motion preferences, color contrast, and mobile layouts at 320px,
  390px and tablet/desktop widths without horizontal overflow.
- On the Cloudflare Pages preview, inspect response headers and browser network
  requests. Run a redacted credential scan before publishing changes.
- Have the business owner review the privacy notice and terms. Do not deploy to
  production or modify DNS until that review and the secure-intake decision are
  complete.