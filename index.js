const express = require("express");
const app = express();

const db = require("./src/config/index");
const bodyParser = require("body-parser");
// require("./demo");
const { userRoute, productRoute } = require("./src/route/index");
require("dotenv").config();

db.dbConnection();

app.use(express.json());

// for image get
app.use(express.static("./"));

app.use("/", userRoute);
app.use("/product", productRoute);

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
  next(res.status(404).json({ message: "Route not found" }));
});

app.listen(process.env.PORT, () => {
  console.log(`=====> server_connected ${process.env.PORT} <=====`);
});

console.log("app.listen(process.env.PORT)")

// const express = require("express");
// const path = require("path");
// const cors = require("cors");
// const httpStatus = require("http-status");

// const { dbConnection } = require("../config/dbConnection");
// // const indexRouter = require("./routes/index"); // adjust path if needed

// const app = express();

// // connect to DB
// dbConnection();

// // middlewares
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "public")));
// app.use(express.urlencoded({ extended: false }));
// app.use(cors());

// // routes
// // app.use("/v1", indexRouter);

// // 404 handler
// app.use((req, res, next) => {
//   res.status(httpStatus.NOT_FOUND).send({
//     message: "Route not found!",
//   });
// });

// // error handler
// app.use((err, req, res, next) => {
//   res.status(err.statusCode || 500).send({
//     message: err?.message || "Internal Server Error",
//     stack: err?.stack,
//   });
// });

// module.exports = app;
