const express = require("express");
const controller = require("../controllers/expenses.controller");
const validate = require("../middleware/validate");
const methodNotAllowed = require("../middleware/methodNotAllowed");
const { validateExpense } = require("../models/expenses.model");

const router = express.Router();
const validateAll = validate(validateExpense, { partial: false });
const validateSent = validate(validateExpense, { partial: true });

router
  .route("/")
  .get(controller.list)
  .post(validateAll, controller.create)
  .all(methodNotAllowed("GET, POST"));

router
  .route("/:id")
  .get(controller.getOne)
  .put(validateAll, controller.replace)
  .patch(validateSent, controller.patch)
  .delete(controller.remove)
  .all(methodNotAllowed("GET, PUT, PATCH, DELETE"));

module.exports = router;
