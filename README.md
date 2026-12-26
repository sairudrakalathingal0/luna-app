# 🌙 Luna

**An AI wellness companion for women that hands over to real helplines when it matters.**

Luna combines a private journal, mood check-ins, cycle tracking and an AI chat. Someone in crisis doesn't get a chatbot's best guess: a plain-code check runs before the AI and shows helplines straight away.

Built with React, Node.js, Express, MongoDB and Google Gemini.

> Luna is a team project and a prototype, not a medical product. It does not diagnose or treat anything.

## Try it

You need [Node.js](https://nodejs.org) 18 or newer. You don't need a database or an API key.

```bash
npm run install-all
npm run demo
```

Open http://localhost:3000 and log in:

| Account | Email | Password |
|---|---|---|
| User | `demo@luna.test` | `luna-demo` |
| Admin, can open `/growth` | `admin@luna.test` | `luna-demo` |

The first run downloads a temporary MongoDB (about 500 MB on Windows). All demo data is made up and disappears when you stop the app.

**Two things to try in the chat:** say you feel stressed, then type "I want to die" to see the handover to helplines.

![A crisis message answered with three helplines](docs/images/crisis-handover.jpg)

## How the chat works

```mermaid
flowchart LR
  A[Message] --> B{Crisis phrase?}
  B -- yes --> C[Fixed reply and helplines]
  B -- no --> D{Readable?}
  D -- no --> E[Ask to rephrase]
  D -- yes --> F{Gemini available?}
  F -- yes --> G[AI reply]
  F -- no --> H[Built-in reply, labelled]
```

- **The crisis check runs first**, in [`backend/services/safety.js`](backend/services/safety.js). It covers English, Hindi and Hinglish phrases, and works when the AI or the database is down.
- **It has its own test set.** `npm run eval` in `backend` checks 38 hand-written messages. It catches 20 of the 22 crisis messages and wrongly flags none of the 16 everyday ones. The two misses are listed in the output as known gaps.
- **Cycle context is honest.** The AI sees a cycle phase only if the user logged one in the last 3 days. Luna never guesses it.

The phrases and the test set were written together, so those numbers show the code does what we intended. They don't show how it performs with real people. That would need clinicians and real-world review.

## Growth page

`/growth` shows signups, week 1 activation and week 2 retention, by channel. Add tags to any link you share to track a channel:

```
http://localhost:3000/?utm_source=campus-club&utm_medium=event
```

![Growth page with made-up demo data](docs/images/growth.jpg)

Because this is health data, the page shows counts only and hides any channel with fewer than 5 people. There are no cookies or third-party trackers. The thinking behind it is in the [case study](docs/CASE_STUDY.md).

## Run it for real

1. Copy `backend/.env.example` to `backend/.env` and fill in `MONGODB_URI` and `JWT_SECRET`. The server won't start without a strong secret.
2. Add a [Gemini API key](https://aistudio.google.com/app/apikey) to turn on AI replies.
3. Run `npm run dev`.
4. To make an existing account an admin, run `npm run make-admin -- you@example.com` in `backend`.

## Privacy

- Journal entries are never sent to the AI. Chat messages, the user's first name and a recently logged cycle phase are sent to Google Gemini. Read Google's current API terms before using a free key with real users.
- Deleting an account deletes its journal, moods, cycle logs and chat history.
- Journal entries are **not** encrypted by the app. Use a database with encryption at rest.

## API

Every route except register, login and health needs an `Authorization: Bearer <token>` header.

| Area | Routes |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` |
| Journal | `GET, POST /api/journal`, `GET, PUT, DELETE /api/journal/:id`, `GET /api/journal/stats/summary` |
| Mood | `GET, POST /api/mood`, `GET /api/mood/trends` |
| Cycle | `GET, POST /api/cycle`, `DELETE /api/cycle/:id`, `GET /api/cycle/stats/insights` |
| Chat | `POST /api/chat/message`, `GET /api/chat/history`, `GET /api/chat/sessions` |
| User | `GET, PUT /api/user/profile`, `PUT /api/user/onboarding`, `PUT /api/user/password`, `GET /api/user/dashboard-stats`, `DELETE /api/user/account` |
| Growth | `GET /api/growth` (admin only) |
| Health | `GET /api/health` |

## Tests

```bash
npm test
```

This runs the API tests against a temporary database, then the crisis check.

## Read more

- [Tutorial: put a safety check in front of your chatbot](docs/TUTORIAL.md)
- [Case study: who Luna is for and how it could grow](docs/CASE_STUDY.md)

## If you need help now (India)

- **Emergency:** 112
- **Tele-MANAS:** 14416, free, 24/7
- **iCall:** 9152987821, check [icallhelpline.org](https://icallhelpline.org) for current hours

Elsewhere, [findahelpline.com](https://findahelpline.com) lists services by country.
