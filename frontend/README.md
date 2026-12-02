# iOtel Hotel Website

A responsive, frontend-only hotel website built with React and JavaScript. The project demonstrates a hash-routed single-page application, reusable components, local image assets, and responsive styling. Booking enquiries are demonstrations only; the site has no backend or reservation service.

## Requirements

- Node.js 20.19 or newer, or 22.12 or newer
- npm

## Run the project

### Windows (PowerShell)

```powershell
git clone https://github.com/Almondszz/Quiz1.git
cd Quiz1\frontend
npm install
npm run dev
```

### macOS or Linux

```bash
git clone https://github.com/Almondszz/Quiz1.git
cd Quiz1/frontend
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available commands

Run these commands from the `frontend` directory:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Check the JavaScript and JSX source with Oxlint. |
| `npm run build` | Create the production site in `dist`. |
| `npm run preview` | Preview the production build locally after running `npm run build`. |

## Pages

The app uses hash routes. Navigation changes the screen without a full-page reload.

| Route | Screen |
| --- | --- |
| `#/` | Hotel landing page, room highlights, stay rates, and hotel amenities. |
| `#/rooms` | Room list and filters, room features, stay rates, and booking enquiry form. |
| `#/story` | Hotel service principles and team information. |

Unrecognized routes show a not-found screen. The shared header and footer are shown on each screen.

## Main features

- Responsive layout with a mobile navigation menu.
- Three room types with local images, descriptions, rates, features, and guest capacities.
- Room filters for all rooms, Essential rooms, and Signature rooms.
- Booking enquiry dialog with 6-, 12-, and 22-hour stay options.
- Guest selection limited by the capacity of the selected room.
- Form confirmation shown in the page; no information is sent to a server.
- Local hotel contact details, address, logo, and room imagery.

## Code structure

```text
frontend/
  index.html
  public/
  src/
    assets/             Local logo and hotel images
    components/         Shared header, footer, cards, and feature sections
    data/hotel.js       Hotel details, room data, rates, and amenities
    screens/            Landing, rooms, story, and not-found pages
    App.jsx             Hash routing and shared app state
    App.css             Layout, responsive rules, and component styles
    bootswatch-morph.css Local Bootstrap and Bootswatch Morph CSS
    index.css           Global styles and design tokens
    main.jsx            React entry point and stylesheet loading
```

The project is written in JavaScript and JSX; it contains no TypeScript source. UI elements are built as project components with Bootstrap classes; React Bootstrap components and other UI component libraries are not used. The local Morph stylesheet is loaded from `src/main.jsx`, so the app does not fetch its theme from a CDN.

## Local assets

- `src/assets/logo.png` is used in the site header and footer and as the browser tab icon.
- `src/assets/landingpic.jpg` is used on the landing page.
- `src/assets/room1.png`, `room2.png`, and `room3.png` are used for the three room types.
- `src/assets/roomrates.jpg` is the guide for the displayed sample stay rates.

The site imagery and theme stylesheet are local. Installing the npm dependencies is still required before running the development server or building the project.
