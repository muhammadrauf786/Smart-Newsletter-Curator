# Smart Newsletter Curator

A content creation SaaS tool for Substack and newsletter writers. Paste up to 5 URLs, select a tone (e.g., Tech Bro, Academic), and the AI will scrape the articles, synthesize the content, and generate a cohesive, formatted newsletter digest. Includes a WYSIWYG editor for final polishing.

## Features
- **Server-Side Scraping:** Uses `cheerio` to fetch and parse `<p>` tags from provided URLs, bypassing client-side CORS issues.
- **Multi-Document Synthesis:** The AI reads all fetched content and creates a unified newsletter digest.
- **WYSIWYG Editor:** Integrated `react-quill` for easy editing before copying to your publishing platform.
- **Graceful Failures:** If a URL is paywalled or blocks scraping, the tool alerts the user to paste the text manually.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
