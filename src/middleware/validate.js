const HttpError = require("../httpError");

function validate(rules, { partial }) {
  return (req, res, next) => {
    const { body } = req;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new HttpError(400, "Request body must be a JSON object");
    }
    const { errors, value } = rules(body, { partial });
    if (errors.length > 0)
      throw new HttpError(400, "Validation failed", errors);
    req.body = value;
    next();
  };
}

module.exports = validate;
