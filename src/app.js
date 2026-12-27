const express = require("express");
const methodNotAllowed = require("./middleware/methodNotAllowed");
const infoController = require("./controllers/info.controller");
const expensesRouter = require("./routes/expenses.routes");

const app = express();

app.use(express.json({ type: () => true }));

app.route("/").get(infoController.info).all(methodNotAllowed("GET"));
app.use("/api/expenses", expensesRouter);

module.exports = app;
