# MedSlot

A lightweight appointment and queue board for small community clinics with limited staff. MedSlot helps a front desk book patients into doctor time slots and rooms without double-booking a doctor or exceeding room capacity.

Built for the GeeksforGeeks × OpenAI **Build with Codex** hackathon. The core scheduling logic was generated with Codex from a written spec (see `EVIDENCE.md`), then verified with automated tests.

## Features

- Book an appointment by patient, doctor, room, date, and time slot
- Prevents doctor double-booking in the same date and slot
- Enforces per-room capacity for each slot
- Rejects past dates, unknown doctors/rooms, and incomplete bookings
- Cancel an appointment to free its slot
- Queue board showing upcoming appointments
- Local-only data: bookings stay in the browser's `localStorage`; no network calls, accounts, or analytics

## Run it

No build step and no dependencies. Either open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server
# then visit http://localhost:8000
```

## Test it

The scheduling core (`src/scheduler.js`) is plain JavaScript that also runs in Node:

```bash
node --test
```

Six tests cover successful booking (without mutating input state), doctor double-booking, room over-capacity, past dates and missing fields, unknown doctors, and cancellation freeing a slot.

## Project structure

- `index.html` — booking form and queue board
- `src/scheduler.js` — core booking/cancellation logic with validation
- `src/app.js` — UI wiring and `localStorage` persistence
- `src/style.css` — styling
- `test/scheduler.test.js` — Node test suite
- `AGENTS.md` — rules for AI coding agents working on this repo
- `EVIDENCE.md` — how Codex was used to build this project
