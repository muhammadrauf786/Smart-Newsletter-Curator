# Smart Newsletter Curator: URL Digest Sketch

Newsletter curation workflow sketch for Next.js: add up to five article links in the interface, choose an editorial tone, generate a digest, and edit it in a rich text canvas.

Full write-up: https://muhammadrauf.com/ai-newsletter-curator-url-digest-nextjs/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, scraping, and the model were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, environment example, or tests, the component barrel file is empty, and the curation route, editor, and tone selector contain escaped template literals. Treat this as workflow sketch material to copy into a real application.

The server fetch path is not production safe. The five link cap exists only in the browser. The route accepts arbitrary addresses and tone text, with no authentication, rate limit, SSRF protection for private or metadata destinations, redirect validation, timeout, response size cap, or content type check. It sends a desktop browser user agent. Do not expose it publicly as committed.

Extraction keeps paragraph text only and truncates each source at 3,000 characters. Title, author, publisher, dates, headings, lists, tables, captions, and links are discarded. There is no deduplication, ranking, freshness check, source registry, citation requirement, or claim verification, so generated claims cannot be traced to publishers.

Partial failure warnings and the mock mode warning are good instincts. But the promised manual paste recovery does not exist in the interface or route, failed sources still enter the synthesis prompt, and an all failed run can still generate a generic digest. Mock tone is inserted into HTML without escaping, and live model HTML has no explicit sanitiser or allowed tag policy.

The editor component is named Markdown but edits HTML, and copy returns raw HTML. Drafts and issue history are not saved, and there is no Markdown, plain text, email safe export, subject line, scheduling, sending, or analytics.

## What exists

- Source link form with a browser side five link cap
- Five editorial tone choices
- Server fetch and paragraph extraction shape with Cheerio
- Partial failure warning panel and labelled mock warning
- Rich text editor canvas with raw HTML copy

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Newsletter-Curator.git
cd Smart-Newsletter-Curator
npm install
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js application first, supply the shell and configuration, and add safe fetching, structured extraction, and source attribution before production use.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, environment example, runnable start.
2. Authenticated route, server side caps, SSRF protection, redirect, timeout, size, and content type limits.
3. Honest collector identity, robots, terms, paywall, licence, and source registry policy.
4. Structured extraction with title, author, publisher, dates, headings, lists, tables, captions, and links.
5. Manual paste recovery per source, stop when evidence is empty or too thin.
6. Deduplication, clustering, ranking, freshness, and shortlist reasons.
7. Numbered source records, citation beside factual claims, name, number, and date checks.
8. Sanitised HTML, escaped mock values, mock label inside saved drafts, warnings kept with issues.
9. Saved drafts, issue history, repeat prevention, Markdown, plain text, and email safe exports.
10. Tests for SSRF, redirects, paywalls, duplicate stories, empty extraction, all sources failing, hostile HTML, mock mode, and clipboard denial.

## Testing

Needed coverage: SSRF and redirect destinations, extraction quality, duplicate coverage, failed source recovery, citation presence, HTML sanitisation, mock labelling, export formats, and clipboard failure.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- Open arbitrary fetch route with no SSRF, auth, rate, timeout, or size guard
- Paragraph only extraction, silent 3,000 character truncation, provenance discarded
- No deduplication, ranking, citations, claim checks, or source policy
- Manual paste promised but missing, failed sources still enter the prompt
- HTML editor and raw HTML copy, no saved drafts or issue history

## Contributing

See CONTRIBUTING.md. Synthetic article fixtures only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
