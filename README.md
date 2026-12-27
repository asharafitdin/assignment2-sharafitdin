# Assignment 2 - Expenses API (Express 5, MVC)

Full name: Sharafitdin Alina. Group: SE2532. Last digit of student ID: 9. Variant: 9 - Expenses.

## Install and run

    npm install
    npm start      # http://localhost:3000 (or PORT)
    npm run dev    # restarts on file changes

## Endpoints

- GET /
- GET /api/expenses (optional ?category=)
- GET /api/expenses/:id
- POST /api/expenses
- PUT /api/expenses/:id
- PATCH /api/expenses/:id
- DELETE /api/expenses/:id

## Architecture

A request first gets an ID and is registered by the logger, then express.json() parses its body.
The router matches method and path and runs validation for POST, PUT and PATCH.
The controller reads req, calls the model and sends the JSON response.
The model validates data and reads and writes data/expenses.json.
Errors from any layer go to one error handler.

## What Express replaced

1. Manual path matching with :id - express.Router() and req.params.
2. Reading the body from the stream and JSON.parse - express.json().
3. sendJson with writeHead and headers - res.status().json() and res.set().
4. new URL() for query parameters - req.query.
5. try/catch around the whole server - Express 5 passes async errors to the error handler.

## AI usage statement

I used Claude in places where I didn’t understand.
