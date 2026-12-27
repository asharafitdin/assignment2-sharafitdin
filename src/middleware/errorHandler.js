const HttpError = require("../httpError");

function send(res, status, message, extra = {}) {
  res.status(status).json({ error: { status, message, ...extra } });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.type === "entity.parse.failed") {
    return send(res, 400, "Invalid JSON in request body");
  }
  if (err instanceof URIError) return send(res, 400, "Bad request URL");
  if (err instanceof HttpError) {
    return send(res, err.status, err.message, { details: err.details });
  }
  console.error(err); // the stack trace stays on the server
  send(res, 500, "Internal server error", { requestId: req.id });
}

module.exports = errorHandler;
