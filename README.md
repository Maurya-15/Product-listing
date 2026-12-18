# Product Listing

A small product catalogue. You can add products, search by name or category, filter by
category, sort by price, mark favourites and delete products. The data is stored in a
database and served through a small REST API.

## Tech stack

- Next.js 16 (App Router, JavaScript)
- Tailwind CSS 4, with the Anek Latin font (downloaded from Google Fonts at build time, so the first build needs internet)
- SQLite, through Node's built-in `node:sqlite` module, with plain parameterized SQL (no ORM)
- Zustand for client state

## Database used

SQLite 3 (the version built into Node.js; 3.47.2 in Node 22.14). The brief allows SQLite. I chose it over
PostgreSQL because it is a single local file, so there is no database server to install or run.

The schema and 14 seed products are in [`db/schema.sql`](db/schema.sql). The app runs that file
once, the first time it opens a database that has no `products` table.

## How to run

You need Node.js 22.13 or newer, because the app uses the SQLite module built into Node. No
database setup is needed. Node may print an "SQLite is an experimental feature" warning; it is
harmless.

1. Clone the repository and open the folder:
   ```bash
   git clone <repository-url>
   cd product-listing
   ```
2. Install the packages:
   ```bash
   npm install
   ```
3. Create the local settings file:
   ```bash
   cp .env.example .env.local
   ```
4. Start the app, then open http://localhost:3000:
   ```bash
   npm run dev
   ```

To go back to the original seed data, stop the server, delete `db/products.db` and start again.

## API reference

| Method | URL | Body | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/products` | none | `200` array of products, newest first | `500` |
| POST | `/api/products` | `{ "name", "category", "price" }` | `201` the created product | `400`, `500` |
| DELETE | `/api/products/:id` | none | `200` `{ "id": 5 }` | `400` invalid id, `404` not found, `500` |

Validation rules for POST:

- `name`: required, up to 100 characters
- `category`: required, up to 50 characters
- `price`: required, a number (or numeric string) that is 0 or more; rounded to 2 decimals

Example request:

```json
{ "name": "Webcam", "category": "Accessories", "price": 2499 }
```

Example `201` response:

```json
{
  "id": 15,
  "name": "Webcam",
  "category": "Accessories",
  "price": 2499,
  "created_at": "2026-01-15 10:30:00"
}
```

Example `400` response:

```json
{
  "error": "Name is required",
  "errors": {
    "name": "Name is required",
    "price": "Price cannot be negative"
  }
}
```

A `500` response has only a general message, such as `{ "error": "Failed to load products" }`.
The details are logged on the server.

## Features

Required:

- Product list loaded from the API, with loading, error (with Retry) and empty states
- Add form with per-field messages; the list updates without a page reload
- Search and category filter, kept in a Zustand store
- Responsive layout: table on larger screens, cards on mobile

Bonus:

- Delete a product
- Sort by price
- Favourites in a second Zustand store, saved in localStorage

## AI tools

I used Claude Code to help scaffold and write parts of this project. I reviewed, tested and
understand every line, and I'm able to explain it.

## What's unfinished / known limitations

- No pagination: the API returns every product, and filtering happens in the browser.
- Products can't be edited, only added and deleted.
- Categories are free text, so "Audio" and "audio" count as two categories.
- Duplicate products are allowed.
- There are no automated tests, because the brief didn't ask for them.
- `node:sqlite` is still marked experimental in Node 22, so its API could change.
- A SQLite file needs a normal disk, so this would not work as is on serverless hosting.

## What I'd improve with more time

- Filter, sort and paginate in SQL, so large catalogues stay fast
- Edit a product with `PATCH /api/products/:id`
- A separate categories table, which would also fix the "Audio"/"audio" problem
- Automated tests for the API and validation
- Store prices as whole paise (integers) to avoid decimal rounding issues
