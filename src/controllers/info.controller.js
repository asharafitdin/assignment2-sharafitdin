const BASE_PATH = "/api/expenses";

function info(req, res) {
  res.status(200).json({
    data: {
      fullName: "Sharafitdin Alina",
      group: "SE2532",
      variant: 9,
      resource: "expenses",
      endpoints: [
        "GET /",
        `GET ${BASE_PATH}?category=<value>`,
        `GET ${BASE_PATH}/:id`,
        `POST ${BASE_PATH}`,
        `PUT ${BASE_PATH}/:id`,
        `PATCH ${BASE_PATH}/:id`,
        `DELETE ${BASE_PATH}/:id`,
      ],
    },
  });
}

module.exports = { info };
