# GetMyServ · Service Providers

A local directory of 10 fictional home service providers. Search by name, category or city and combine the search with a category filter. The page uses Next.js, React, TypeScript and plain CSS. The API runs on Node.js in the same project.

## Run locally

Use Node.js 24 LTS or newer and npm. From the folder containing `package.json`, run

```sh
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). The app binds to the local machine. No environment variables, accounts or database setup are needed.

## API

```sh
curl -i http://127.0.0.1:3000/api/providers
```

`GET /api/providers` takes no parameters or request body. A successful response is `200 OK` with an `application/json` array of 10 objects. The first object is shown below.

```json
{
  "id": 1,
  "name": "Arjun Mehta",
  "category": "Plumbing",
  "city": "Mumbai",
  "description": "Fixes leaking taps, clears blocked drains and installs bathroom fittings."
}
```

Each ID is a unique positive integer. The other four fields are strings. **View API** opens the full response. In Postman, select **GET**, enter the same URL, leave the body empty and press **Send**. Follow the [screenshot checklist and three-minute recording outline](docs/DEMO.md).

| Request or condition | Response |
| --- | --- |
| Query parameters, e.g. `?city=Mumbai` | 400 with a JSON error |
| POST, PUT, PATCH or DELETE | 405 with a JSON error and `Allow: GET, HEAD, OPTIONS` |
| Unreadable or invalid data file | 500 with `{"error":"Unable to load providers."}` |

## How it works

- [The route](app/api/providers/route.ts) reads [local JSON](data/providers.json). [The shared type and validation](lib/provider.ts) check records at the API and browser boundaries.
- [The page](app/page.tsx) renders the header and [directory](components/Directory.tsx). The directory fetches the array, derives the dropdown choices and filters it in memory. It retries on demand after a failed request.
- [ProviderCard](components/ProviderCard.tsx) derives initials from each name. [Icon](components/Icon.tsx) contains the small inline SVGs. [The root layout](app/layout.tsx) loads the [styles](app/globals.css) and local DM Sans font with its [license](app/fonts/OFL.txt).

## SQL

With the SQLite CLI installed, run the [schema, seed and city query](sql/providers.sql) against a fresh in-memory database.

```sh
sqlite3 -header -column :memory: < sql/providers.sql
```

| city | provider_count |
| --- | ---: |
| Mumbai | 3 |
| Bengaluru | 2 |
| Delhi | 2 |
| Pune | 2 |
| Hyderabad | 1 |

The query groups rows by city, counts each group and orders ties alphabetically. The app reads JSON independently of this SQL exercise.

## Verify

Follow the [five manual cases](docs/TESTING.md) with the dev server running. See the [mobile bug report](docs/BUG_REPORT.md) and [AI assistance disclosure](AI_ASSISTANCE.md). To check the production version, stop the development server with Ctrl+C, then run

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Open the same local URL. Use Ctrl+C to stop the server.

## Limitations

- This is a read-only sample. Changes to the JSON need a page reload and a matching edit to the SQL seed. Filtering ten records in the browser keeps requests simple.
- npm may warn that ESLint 9 is deprecated. The pinned version matches the supported range of the React, import and accessibility plugins used by this Next.js lint configuration.
