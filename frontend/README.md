# iOtel Hotel Website

iOtel is a responsive, front-end-only hotel website built with React 19, JavaScript, and Vite. It is a single-page application with hash-based navigation, reusable project components, and a locally bundled Bootswatch Morph theme. The booking form is a demonstration; it does not send or store reservations.

## Business background and redesign context

This project uses iOtel as its selected business for a website-improvement exercise. iOtel is a hotel in the Fields Avenue / Walking Street area of Balibago, Angeles City, Pampanga. Its public website presents it as an affordable-luxury “kiosk hotel” and emphasizes flexible short stays, automated self-check-in and self-check-out, and reducing manual steps while retaining basic hospitality. The listed services include self-service coffee and hot water, food options, vending machines, money changing, laundry, and partnerships with restaurants and a gym.

The concept is aimed at guests who value convenient access to nearby restaurants, bars, shopping, transport, and Clark International Airport, as well as travelers who need a shorter or more flexible stay than a traditional overnight booking. The public pages reviewed for this project describe the hotel and its services, but do not establish a verifiable founding date or founder history. This README therefore describes iOtel’s publicly stated business concept rather than making unsupported claims about when or how the business started.

The redesign is a front-end prototype inspired by iOtel’s publicly available information and imagery. It reorganizes that information into a home page, a room-selection page, and a story page, with shared navigation and a consistent visual style.

### Why the existing website was selected for improvement

The original site communicates iOtel’s kiosk-hotel concept and lists useful amenities, but the reviewed pages also present opportunities to make the decision and booking journey clearer:

- **The main booking path leaves the site.** The homepage’s prominent booking links open a Facebook Messenger conversation. That can be useful for direct assistance, but it takes guests out of the website before they can complete an enquiry. This prototype instead offers an on-page booking enquiry form. It only demonstrates the interaction locally; it does not contact the hotel or make a reservation.
- **Important information is spread across long sections and separate pages.** The homepage introduces the hotel, safety, kiosks, flexible stays, and amenities in a long sequence, while room images, rates, and room features are on the rooms page. The redesign groups the introduction, room choices, rates, and amenities into distinct sections and provides a dedicated rooms page to make the content easier to scan.
- **Room comparison can be more direct.** The original rooms page presents a series of room images and a feature list. The redesign puts each room into a consistent card with its name, category, size, guest capacity, short description, and selected features. Category filters help visitors narrow the three room options.
- **Published stay information appears inconsistent or dated.** On the pages reviewed on December 2, 2026, the homepage describes 6-, 12-, and 24-hour stays, while the rooms page labels its rates “YEAR 2023” and lists 4-, 6-, and 22-hour options. The different durations and the dated rate label may leave guests unsure which terms apply. The prototype presents a simpler rate section, but its figures are illustrative project data, not verified current hotel prices.
- **The prototype makes key details easier to scan.** Shared navigation, consistent section headings, room filters, and responsive layouts give visitors clearer paths to room details and hotel information across desktop and mobile screen sizes.

These are observations about the public pages at the time they were reviewed, not claims about the hotel’s current operations. Before using this prototype for a real business, iOtel should verify all prices, stay durations, room details, contact information, and booking procedures.

Reference pages: [iOtel homepage](https://iotel.ph/) and [iOtel rooms and rates](https://iotel.ph/hotel-rooms/).

## Requirements

- Git
- Node.js 20.19 or newer, or 22.12 or newer
- npm

## Install and run

From a parent directory that does not already contain a `Quiz1` folder, clone the repository. Then run the commands from its `frontend` directory, where `package.json` and the lockfile are located. If `Quiz1` already exists, choose another clone-folder name and use that name in the `cd` or `Set-Location` command.

### Windows (PowerShell)

```powershell
git clone https://github.com/Almondszz/Quiz1.git
Set-Location Quiz1\frontend
npm ci
npm run dev
```

### macOS or Linux

```bash
git clone https://github.com/Almondszz/Quiz1.git
cd Quiz1/frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. Stop the development server with `Ctrl+C`.

## Available commands

Run these commands from the `frontend` directory.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run lint` | Check JavaScript and JSX with Oxlint. |
| `npm run build` | Create the production build in `dist`. |
| `npm run preview` | Preview the production build after running `npm run build`. |

## Pages and routes

The app uses hash routes, so navigating between screens does not reload the page.

| Route | Screen |
| --- | --- |
| `#/` | Hotel introduction, room highlights, stay rates, and amenities. |
| `#/rooms` | Room types and filters, room features, stay rates, and the booking enquiry form. |
| `#/story` | Hotel service principles and team information. |

Unknown routes show a not-found screen. The header and footer are shared across screens.

## Rooms, rates, and amenities

The rooms screen includes three rooms, each with a maximum guest count:

| Room | Category | Maximum guests |
| --- | --- | ---: |
| New York Room | Essential | 1 |
| Astro Room | Signature | 2 |
| Electro Room | Signature | 3 |

The prototype displays sample stay rates of PHP 600 for 6 hours, PHP 1,200 for 12 hours, and PHP 1,400 for 22 hours. These are static project values from `src/data/hotel.js`; they are not confirmed current iOtel prices and should not be used to make a booking decision. The enquiry form limits guest selection to the selected room's capacity and displays a local confirmation; it does not submit a real booking.

Room information includes free WiFi and wired internet, a 32-inch LED TV with Netflix and YouTube, work/sleep/ambient lighting, a separate toilet and shower area, a padded headboard, quality linens, air-conditioning controls, luggage storage, a safety deposit box, outlets, and clothes hangers.

Hotel amenities include 24-hour self-check-in and self-check-out kiosks, flexible walk-in stay durations, self-service coffee and hot water, breakfast and lunch sets, vending machines, money changing, restaurant and gym partnerships, and laundry service.

## Hotel contact details

- **Address:** Lot 1 & 2 Blk 1 Fields Avenue, Balibago, Angeles City, Pampanga, Philippines
- **Phone:** (0919) 003-4003
- **Email:** reservations@iotel.ph

## Project structure

```text
.
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── assets/                 Logo and hotel images
    ├── components/             Shared header, footer, room, and feature components
    ├── data/hotel.js           Hotel, room, rate, feature, and amenity data
    ├── screens/                Landing, rooms, story, and not-found screens
    ├── App.jsx                 Hash routing and shared application state
    ├── App.css                 Layout and responsive component styles
    ├── bootswatch-morph.css    Local Bootstrap and Morph theme stylesheet
    ├── index.css               Global styles and design tokens
    └── main.jsx                React entry point and stylesheet loading
```

## Front-end implementation

- The project uses JavaScript and JSX; there are no TypeScript source files.
- UI components are implemented in this project and use Bootstrap classes. React Bootstrap components and other UI component libraries are not used.
- Bootswatch Morph and the hotel images are local files. The theme is loaded from `src/main.jsx`, not from a CDN.
- `src/assets/logo.png` is used in the header, footer, and browser tab. `landingpic.jpg`, `room1.png`, `room2.png`, and `room3.png` provide the landing and room imagery.
- The site has no backend. Installing npm dependencies requires internet access; the external map link also requires a connection.
