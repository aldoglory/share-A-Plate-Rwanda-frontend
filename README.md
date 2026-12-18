# Share A Plate Rwanda – Frontend

- **Student:** Ruterana Gloire
- **Student ID:** 27717
- **Course:** INSY 8322 Web Technology and Internet
- **Backend repo:** https://github.com/aldoglory/share-a-plate-rwanda-backend

Every day, restaurants, shops and households throw away food that is still good to eat. Share A Plate Rwanda tries to fix that: donors register their surplus food, it gets dropped at a collection point, and recipients (people or organisations in need) pick it up.

This repo is the React side of the project. It talks to a Spring Boot backend, which stores everything in PostgreSQL.

## Built with
- React, set up with Vite
- React Router for navigation
- Axios for calling the backend
- Plain CSS, no UI library

## Running it locally

You need all three pieces running: the database, the backend, and this frontend.

**1. Database**

Start PostgreSQL and make sure a database called `share_a_plate` exists.

**2. Backend**

1. Open the `share-a-plate-rwanda-backend` project in your IDE.
2. Put your own PostgreSQL username and password in `src/main/resources/application.properties`.
3. Run `ShareAPlateRwandaApplication`. It starts on `http://localhost:8083`.

**3. Frontend**

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## What's in the app

| Address | What you can do there |
|---|---|
| `/` | See the overall numbers and how many donations are in each status |
| `/food-types` | Add, edit and delete food types |
| `/collection-points` | Manage collection points and see which ones are free |
| `/recipients` | Manage recipients and search for one |
| `/recipients/:registrationNumber/collected-items` | See everything a recipient has collected |
| `/donors` | Add, edit and delete donors |
| `/donors/:id` | Open a donor to add a food type or change their collection point |
| `/donations` | Filter donations by status, move them to the next status, delete them, or list the ones between two dates |
| `/donations/new` | Record a new donation |
| `/donations/:id` | Open a donation and add a collected item to it |

## How the code is organised

- `src/api/api.js` holds the backend address. If the backend moves, this is the only file to change.
- `src/services/` has one file per entity (donors, donations, and so on), each wrapping the API calls for it.
- `src/components/` has two shared pieces: `Layout`, the menu that wraps every page, and `Message`, which shows success messages in green and errors in red.
- `src/pages/` has one file per screen.
