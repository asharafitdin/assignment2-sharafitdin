const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const DATA_DIR = path.join(__dirname, "..", "..", "data");
const DATA_FILE = path.join(DATA_DIR, "expenses.json");

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, "[]\n");
    return [];
  }
}

async function writeAll(records) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2) + "\n");
}

let queue = Promise.resolve();
function withLock(task) {
  const result = queue.then(task);
  queue = result.catch(() => {});
  return result;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isRealDate(value) {
  if (typeof value !== "string" || !DATE_RE.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

const isNonEmptyString = (v) => typeof v === "string" && v.trim().length > 0;

const FIELDS = {
  description: {
    valid: isNonEmptyString,
    message: "description must be a non-empty string",
  },
  amount: {
    valid: (v) => typeof v === "number" && Number.isFinite(v) && v > 0,
    message: "amount must be a number greater than 0",
  },
  category: {
    valid: isNonEmptyString,
    message: "category must be a non-empty string",
  },
  date: {
    valid: isRealDate,
    message: "date must be a valid date in YYYY-MM-DD format",
  },
};

function validateExpense(body, { partial }) {
  const errors = [];
  const value = {};

  for (const [name, rule] of Object.entries(FIELDS)) {
    if (!Object.hasOwn(body, name)) {
      if (!partial) errors.push(`${name} is required`);
      continue;
    }
    if (rule.valid(body[name])) {
      value[name] =
        typeof body[name] === "string" ? body[name].trim() : body[name];
    } else {
      errors.push(rule.message);
    }
  }

  return { errors, value };
}

async function findAll(category) {
  const records = await readAll();
  if (category === undefined) return records;
  const wanted = category.toLowerCase();
  return records.filter((r) => r.category.toLowerCase() === wanted);
}

async function findById(id) {
  const records = await readAll();
  return records.find((r) => r.id === id);
}

function create(value) {
  return withLock(async () => {
    const records = await readAll();
    const now = new Date().toISOString();
    const record = {
      id: crypto.randomUUID(),
      ...value,
      createdAt: now,
      updatedAt: now,
    };
    records.push(record);
    await writeAll(records);
    return record;
  });
}

// shared by PUT and PATCH: find the record, build the new version, save it
function update(id, build) {
  return withLock(async () => {
    const records = await readAll();
    const index = records.findIndex((r) => r.id === id);
    if (index === -1) return null;
    records[index] = {
      ...build(records[index]),
      updatedAt: new Date().toISOString(),
    };
    await writeAll(records);
    return records[index];
  });
}

const replace = (id, value) =>
  update(id, ({ createdAt }) => ({ id, ...value, createdAt }));

const patch = (id, value) =>
  update(id, (existing) => ({ ...existing, ...value }));

function remove(id) {
  return withLock(async () => {
    const records = await readAll();
    const index = records.findIndex((r) => r.id === id);
    if (index === -1) return false;
    records.splice(index, 1);
    await writeAll(records);
    return true;
  });
}

module.exports = {
  validateExpense,
  findAll,
  findById,
  create,
  replace,
  patch,
  remove,
};
