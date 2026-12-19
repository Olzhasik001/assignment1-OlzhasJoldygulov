# Assignment 1 - Recipes API (Node.js, no frameworks)

- **Full name:** Olzhas Joldygulov
- **Group:** SE-2533
- **Last digit of student ID:** 3
- **Variant:** 3 - Recipes (`/api/recipes`)

## Install and run

```bash
npm install
npm start      # production-like run
npm run dev    # restarts on file changes (node --watch)
```

Server listens on `PORT` or 3000. Requires Node.js 22+.

## Endpoints

| Method | Path | Description | Example |
|--------|------|-------------|---------|
| GET | / | API info | `curl http://localhost:3000/` |
| GET | /api/recipes | List, optional `?difficulty=easy` | `curl "http://localhost:3000/api/recipes?difficulty=easy"` |
| GET | /api/recipes/:id | Get one | `curl http://localhost:3000/api/recipes/<id>` |
| POST | /api/recipes | Create | `curl -X POST http://localhost:3000/api/recipes -H "Content-Type: application/json" -d '{"name":"Soup","cuisine":"Russian","difficulty":"easy","cookingTime":30}'` |
| PUT | /api/recipes/:id | Replace | `curl -X PUT http://localhost:3000/api/recipes/<id> -H "Content-Type: application/json" -d '{"name":"Soup","cuisine":"Russian","difficulty":"medium","cookingTime":45}'` |
| PATCH | /api/recipes/:id | Partial update | `curl -X PATCH http://localhost:3000/api/recipes/<id> -H "Content-Type: application/json" -d '{"cookingTime":50}'` |
| DELETE | /api/recipes/:id | Delete | `curl -X DELETE http://localhost:3000/api/recipes/<id>` |

## Project structure

- `src/server.js` - server, logger, top-level error handling
- `src/router.js` - matches method and path to a handler, 404 and 405
- `src/handlers.js` - one function per endpoint
- `src/storage.js` - readAll / writeAll with fs/promises
- `src/validate.js` - validation rules
- `src/utils.js` - sendJson, sendError, parseBody

## AI usage statement

Напишите здесь правду. Например: "I used Claude (Anthropic) to generate the initial
version of the code and the Postman collection, and to explain the structure. I reviewed
the code and can explain every part of it."

## AI usage statement

I used Claude (Anthropic) as an AI assistant for this assignment. It helped me understand the task, plan the project structure, and generate the initial code for the server, router, handlers, storage, validation and utilities, as well as the README template and the Postman collection. I set up the project, pasted the code into the files, ran and tested the API with Postman, and made the commits myself.