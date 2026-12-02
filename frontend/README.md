# iOtel Angeles City

A frontend-only hotel website redesign concept for a fictional, small-footprint luxury hotel in Angeles City, Philippines. The project is inspired by the real-world YOTEL brand and reworks the guest experience around a more direct route from discovering the hotel to comparing a room and making a booking enquiry.

> **Fictional concept:** iOtel, its Angeles City property, address, rates, room inventory, team, and contact details are sample content created for this project. iOtel is not affiliated with YOTEL, and the booking form does not create a real reservation.

## Background and redesign rationale

YOTEL describes its approach as cleverly designed, technology-enabled stays in city centres and transport hubs. Its official brand story says that it began at London Gatwick in 2007, bringing the efficiency and intelligent design of first-class airline cabins to hotels. That idea of making a compact space feel considered is the starting point for this redesign.

YOTEL is a global hotel brand, so its website needs to introduce multiple locations, hotel types, and experiences. For this single-property student concept, I wanted the first visit to answer a narrower set of questions more quickly: What is this hotel like? Which room fits me? How much does it cost? Where is it, and how do I contact someone? The redesign therefore brings a concise property introduction, sample room rates and features, an enquiry action, and local contact information into one coherent experience. It also gives the hotel's design philosophy its own screen instead of mixing the story into the room-selection flow.

## Screens and routes

Navigation uses hash-based routes, so moving between screens updates the URL and view without a full-page reload. The same shared header and footer appear on every screen.

| Route | Screen |
| --- | --- |
| `#/` | **The hotel:** Property introduction, location, three room highlights, the three stay-duration rates, guest comforts, and a short introduction to the iOtel concept. |
| `#/rooms` | **Rooms:** Three sample room types with sizes, guest capacity, features, a starting rate, and Essential/Signature filters. Room actions open the booking enquiry form. |
| `#/story` | **Our thinking:** The concept's design and hospitality principles, a note about the fictional team, and context about the real-world inspiration. |

An unrecognized hash route displays a small not-found screen. The header and hotel-page **Find your stay** actions navigate to `#/rooms` without reloading. Room booking actions open an accessible enquiry dialog; a successful form submission shows an on-page confirmation only. It does not contact a server or reserve a room.

## Design and implementation

- React with JavaScript and Vite. No TypeScript.
- Custom React components and data-driven room cards; no React Bootstrap components or other UI component libraries.
- Bootstrap layout and utility classes, with the Bootswatch **Morph** theme and a small set of custom styles.
- A muted sage, warm off-white, and charcoal palette with restrained neumorphic details, responsive layouts, and mobile navigation.
- The app shell and hash-based routing live in `src/App.jsx`. Shared UI components are in `src/components`, screen components are in `src/screens`, and hotel, room, and stay-rate data lives in `src/data/hotel.js`.
- The supplied rate guide is represented as PHP 600 for 6 hours, PHP 1,200 for 12 hours, and PHP 1,400 for 22 hours.
- The logo, landing image, and three room photos are imported from `src/assets`, so the pages do not request those images from an external service. The rooms screen intentionally uses three room types.
- The interface is a frontend demonstration. Availability, payments, reservations, and enquiry delivery are not connected to a backend.

## Run locally

### Requirements

- Node.js 22.12 or newer (or Node.js 20.19 or newer)
- npm

### Windows PowerShell

```powershell
git clone <repository-url>
cd <repository-folder>\frontend
npm install
npm run dev
```

### macOS or Linux

```bash
git clone <repository-url>
cd <repository-folder>/frontend
npm install
npm run dev
```

Open the local address printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

To run the project's linter:

```bash
npm run lint
```

## Local assets

- `src/assets/logo.png`: iOtel logo used in the header and footer.
- `src/assets/landingpic.jpg`: supplied weekend-stay artwork shown beside the landing-page introduction.
- `src/assets/room1.png`, `room2.png`, and `room3.png`: supplied room artwork used on the home and rooms screens.
- `src/assets/roomrates.jpg`: supplied rate guide used as the source for the three displayed sample rates.

The site images are bundled from these local files; the room imagery does not depend on an internet connection.

## Research references

- [YOTEL — This is YOTEL](https://www.yotel.com/en/this-is-yotel): brand story and description of its design-led, technology-enabled hotel experience.
- [YOTEL — Official website](https://www.yotel.com/): real-world business selected as the redesign reference.
- [Bootswatch — Morph](https://bootswatch.com/morph/): Bootstrap theme described as “A neumorphic layer.”
