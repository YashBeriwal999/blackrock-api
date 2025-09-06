# Investors & Commitments API

NestJS + Prisma backend for aggregating investor commitment data. Ingests a CSV, transforms to JSON, seeds Postgres, and exposes investor commitments data endpoints for use by a UI layer.

## Features

* Consolidated investors list with total commitment (BigInt-safe serialization).
* Per‑investor commitment breakdown by asset class + overall total row.
* Drill‑down raw records per commitment class (or All).
* CSV → JSON transform & reseed on dev startup.

## Tech Stack

* NestJS
* TypeScript
* Prisma ORM + PostgreSQL

## Prerequisites

* Node.js >= 18
* PostgreSQL server running locally (user with create DB / schema privileges)
* Latest Prisma version (may be needed to be installed globally if it throws prisma related error)
* Create `.env` similar to `.env.sample` and update DB creds

## Project Structure (key parts)

```
src/
	main.ts              # Bootstraps app, triggers seed
	app.module.ts        # Root module 
	investor/
		investor.controller.ts  # /investor endpoints
		investor.service.ts     # Aggregations & queries
	prisma/
		prisma.service.ts  # Extends PrismaClient
prisma/
	schema.prisma        # Contains Model
	migrations/          # History
seed/
	data.csv             # Source data
	csvToJson.ts         # Builds output.json
	output.json          # Parsed data consumed by seed
	seed.ts              # Seed Postgres DB table
```

## Running Locally

Install deps:
```
npm install
```

Start (csv transform + migrate + watch + seed):
```
npm run start:dev
```

## Data Ingestion Flow

1. `seed/data.csv` → `npm run csvToJson` → `seed/output.json`.
2. App start calls `seedData()` (truncates table, re-inserts all rows).


## Request Flow

1. UI calls `GET /investor/` → shows table of investors + total commitment.
2. User selects an investor → UI calls `/investor/:investorName/commitments` for the selected investor's commitment‑class aggregates.
3. User clicks a commitment asset class → UI calls `/investor/:investorName/commitments/:commitmentClass` for corresponding records.
4. Selecting "All" fetches every record for that investor.
