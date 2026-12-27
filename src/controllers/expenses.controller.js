const model = require("../models/expenses.model");
const HttpError = require("../httpError");

function ensureFound(result) {
  if (!result) throw new HttpError(404, "Expense not found");
  return result;
}

async function list(req, res) {
  // ?category=a&category=b gives an array: take the first value
  const [category] = [].concat(req.query.category ?? []);
  const records = await model.findAll(category);
  res.status(200).json({ count: records.length, data: records });
}

async function getOne(req, res) {
  const record = ensureFound(await model.findById(req.params.id));
  res.status(200).json({ data: record });
}

async function create(req, res) {
  const record = await model.create(req.body);
  res
    .status(201)
    .set("Location", `${req.baseUrl}/${record.id}`)
    .json({ data: record });
}

async function replace(req, res) {
  const record = ensureFound(await model.replace(req.params.id, req.body));
  res.status(200).json({ data: record });
}

async function patch(req, res) {
  const record = ensureFound(await model.patch(req.params.id, req.body));
  res.status(200).json({ data: record });
}

async function remove(req, res) {
  ensureFound(await model.remove(req.params.id));
  res.status(204).end();
}

module.exports = { list, getOne, create, replace, patch, remove };
