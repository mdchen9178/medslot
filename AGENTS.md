# MedSlot — Agent Guide

## Project
MedSlot is a lightweight community-clinic appointment and queue board for small clinics with limited staff. It runs as a static web app with no build step and no external dependencies.

## Rules for agents
- Keep it dependency-free: plain HTML, CSS, and JavaScript only.
- Core scheduling logic lives in `src/scheduler.js` and must stay testable in Node.
- Never double-book a doctor in the same time slot; never exceed room capacity.
- Run `node --test` before claiming a change works; report real test output.
- Keep patient data local-only (localStorage); do not add network calls or analytics.
