# Intellia360 Discover – Blog & Articles

A standalone Next.js starter module for the Intellia360 blog experience, styled to follow the supplied IntelliPlay reference: white navigation, dark navy content surfaces, electric-blue actions, purple premium accents and rounded cards.

## Included
- Discover homepage with 6 content pillars and all 12 article titles from the supplied distribution image.
- Search and category filtering.
- Individual article routes with table of contents, article sections, activities, IntelliPlay connection and end-of-article conversion CTAs.
- Category landing pages.
- SEO metadata generated per article.
- Responsive layouts.

## Run locally
1. Install Node.js 20 or later.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000/discover`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the framework preset as Next.js.
4. Deploy.

## Important integration work before production
This is a standalone frontend starter because the existing Intellia360 source repository and production routes were not provided in this chat. Before merging into the live site:
- Connect the existing header/navigation and authentication.
- Replace placeholder links (`/#free-trial`, `/membership`, `/student/intelliplay`) with the real routes.
- Confirm free-trial eligibility and membership destinations.
- Replace generic article/game visual treatments with approved brand assets and actual IntelliPlay game thumbnails.
- Editorially review and fact-check all article copy and add source citations.
- Add analytics events for article views, scroll depth, quiz completion, IntelliPlay clicks, trial clicks and membership clicks.
- Add a real quiz component and CMS/MDX workflow if editors need to update content without code changes.
- Confirm canonical domain and sitemap/robots configuration.

## Content note
All 12 article titles match the provided distribution screenshot. Article copy is an initial structured draft for layout implementation, not a final research-reviewed publication.
