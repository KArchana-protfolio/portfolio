README
· MD
K. Archana — Portfolio

A princess-adventure themed portfolio for K. Archana, UI/UX Designer & Frontend Developer. The landing page is a "world map" of islands, each leading to a section of the portfolio, with falling pixel-art blossoms along the way.

Features
World-map landing page with a path drawn between the section islands on wider screens
Six sections: Home, About, Projects, Skills, Experience & Education, Contact
Résumé page with a one-click PDF download generated in the browser
Interactive petals on a canvas that swirl around the pointer
Scroll-reveal animations
Responsive layout with a mobile menu
Reduced-motion support that skips reveals and slows the petals
Contact form that opens a prepared message in the visitor's email app
Tech stack

React 19, TypeScript, Vite 8, plain CSS and Oxlint.

Getting started

You need Node.js 20.19+ or 22.12+.

bash
npm install
npm run dev

Vite prints the local address, usually http://localhost:5173.

Command What it does
npm run dev Start the development server
npm run build Type-check and build to dist/
npm run preview Preview the production build
npm run lint Run Oxlint
Project structure
├── index.html Entry page for the full site
├── landing.html Entry page for the landing-only build
├── public/ Island artwork and icons
└── src/
├── main.tsx App entry
├── App.tsx Routing, section pages and résumé
├── Landing.tsx World-map landing page
├── theme.css Styles
├── assets/ Images
├── components/ Petals, Mountains, BuildIntro
├── data/
│ ├── portfolio.ts All portfolio content
│ └── createResumePdf.ts
└── standalone/ Entry for the landing-only build
Editing content

Text, projects, skills, experience and contact details live in src/data/portfolio.ts. The projects shown on the site come from liveProjects.

Navigation

Sections use hash links (#about, #projects, #skills, #journey, #castle, #resume), so the site can be hosted as static files without server routing rules.

Featured projects
Society Connect: society management web app
FurniHome: furniture website
HemoCell: blood donation awareness website
