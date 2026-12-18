# Vipin Sharma | Portfolio

[View the live portfolio](https://vipin-sharma-dev.workspace-550680.chatgpt.site)

A single-page portfolio with a Next.js static export, TypeScript, Tailwind CSS, Framer Motion and Lucide. All images and fonts are served locally. Contact links use the visitor’s email or phone app.

## Local development

Use Node.js 22 or 24. Run `npm ci` and `npm run dev`. Run `npm run check` to check TypeScript. Run `npm run build` for a production export in `out/`.

## Updating content

- Edit project links, descriptions and skill groups in `components/content.ts`. Profile text, education, internship and leadership appear in `app/page.tsx`.
- Replace the PDF in `public/` when updating the résumé. Update both portrait variants in `public/images/` to change the hero.
- The DocTime and CareVault images show the deployed homepages. The analytics image shows the monthly revenue plot from the project outputs. The Python image shows the Expense Tracker source code in the Cantilever repository.
- The single-page navigation uses section IDs. The animation honours reduced motion, and theme choice is stored locally.
