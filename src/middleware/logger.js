function logger(req, res, next) {
  const startedAt = Date.now();
  res.on("finish", () => {
    const time = new Date().toISOString();
    const shortId = req.id.slice(0, 8);
    console.log(
      `[${time}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - startedAt}ms`,
    );
  });
  next();
}

module.exports = logger;
