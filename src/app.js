const express = require("express");
const requestId = require("./middleware/requestId");
const logger = require("./middleware/logger");
const methodNotAllowed = require("./middleware/methodNotAllowed");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const infoController = require("./controllers/info.controller");
const expensesRouter = require("./routes/expenses.routes");

const app = express();

app.use(requestId);
app.use(logger);

app.use(express.json({ type: () => true }));

app.route("/").get(infoController.info).all(methodNotAllowed("GET"));
app.use("/api/expenses", expensesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
