# K Shiva Kumar — Portfolio

A responsive, single-page portfolio showcasing my selected projects, professional experience, skills, education, and contact information. Built with React, TypeScript, Vite, and Tailwind CSS.

## Live site

[View the portfolio](https://kavalishivaportfolio.vercel.app/)

## Features

- Responsive portfolio layout
- Profile introduction and career highlights
- Selected projects with descriptions, technology stacks, and links
- Professional experience, skills, education, and certifications
- Contact links and a copy-email button
- Portfolio content maintained in a central data file

## Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS 4
- Lucide React icons

## Getting started

### Prerequisites

- Node.js 20 or later
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Build for production

```bash
npm run build
```

The production-ready site is generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Project structure

```text
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── components/
    │   ├── Contact.tsx
    │   ├── Education.tsx
    │   ├── Experience.tsx
    │   ├── Hero.tsx
    │   ├── Nav.tsx
    │   ├── Skills.tsx
    │   └── Work.tsx
    └── data/
        └── portfolio.ts
```

## Customization

- Update profile details, projects, experience, skills, education, and certifications in `src/data/portfolio.ts`.
- Replace the placeholder resume URL in that file with a link to your resume.
- Adjust styles in `src/index.css` and the relevant component files.

Review the profile and contact details in the portfolio data before publishing changes.

## Deployment

This portfolio is hosted on [Vercel](https://vercel.com/). The production site is available at [kavalishivaportfolio.vercel.app](https://kavalishivaportfolio.vercel.app/).

To deploy your own copy, import the repository into Vercel. Vercel can detect the Vite project; use `npm run build` as the build command and `dist` as the output directory.

## License

No license has been specified for this project. Add a `LICENSE` file if you want to define terms for reuse.
