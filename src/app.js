const express = require("express");
const authRouter = require("./Routes/auth.routes");
const cookieParser = require("cookie-parser");

const app = express();

// middle where to convert the data to json
app.use(express.json());

// for cookies
app.use(cookieParser());

// routes
app.use("/api/auth", authRouter);

module.exports = app;
