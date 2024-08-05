# Product Requirements Document (PRD)

**Project Title:** Smart Newsletter Curator
**Category:** React/Next.js - Web Applications
**Target Audience:** Content Creators, Substack Writers.

## 1. Executive Summary & Objective
Curating a weekly newsletter requires reading dozens of articles. The "Smart Newsletter Curator" allows a writer to paste 5 URLs. A Next.js API route fetches the raw text from those URLs (via a scraper), passes them to an LLM, and generates a cohesive, formatted newsletter digest with a snappy intro, bulleted summaries, and a custom tone (e.g., "Tech Bro", "Academic").

## 2. Core Features & Capabilities
- **URL Scraping:** Uses a library like `cheerio` on the server side to extract the `<p>` tags from the provided URLs, bypassing CORS issues.
- **Multi-Document Summarization:** The LLM reads all 5 scraped articles and synthesizes them into a single Markdown document.
- **Markdown Editor:** The frontend displays the generated newsletter in a WYSIWYG editor (`react-quill` or `novel`) for final human editing before copying to Substack.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Content Aggregation & Summarization.
- **Dependencies:** `cheerio`, `openai`, `novel` (or `react-quill`).

### 3.1 Required Directory Structure
```text
Smart_Newsletter_Curator/
├── Smart_Newsletter_Curator_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/curate/route.ts
├── components/
│   ├── UrlListInput.tsx
│   ├── MarkdownEditor.tsx
│   └── ToneSelector.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Content Creation SaaS" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Smart Newsletter Curator`.
  - **Commit 2:** Message: `Add Cheerio server-side URL scraping`.
  - **Commit 3:** Message: `Integrate LLM multi-document synthesis and Novel WYSIWYG editor`.

## 5. Security & Edge Cases
- **Scraping Protections:** Medium or Substack URLs might block the basic `cheerio` scraper. The API route should handle HTTP 403 errors gracefully, returning a message to the frontend: "Could not read Article 3 due to paywall. Please paste the text manually."
