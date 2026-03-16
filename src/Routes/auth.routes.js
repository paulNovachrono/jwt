const express = require("express");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const authRouter = express.Router();
const crypto = require("crypto");

// reg api
authRouter.post("/register", async (req, res) => {
  const { name, age, email, password } = req.body;

  const existUser = await userModel.findOne({ email });
  if (existUser) {
    res.status(400).json({ message: "User Already Exists" });
    return;
  }

  const hashedPassword = crypto
    .createHash("md5")
    .update(password, "utf8")
    .digest("hex");

  const newUser = await userModel.create({
    name,
    age,
    email,
    password: hashedPassword,
  });

  const JWT_SECRET = process.env.JWT_SECRET;
  const token = jwt.sign({ id: newUser._id, email: newUser.email }, JWT_SECRET);

  res.cookie("jwt_token", token);

  res.status(201).json({ message: "User Crated successfully", newUser, token });
});

// dummy
authRouter.get("/protected", (req, res) => {
  console.log(req.cookies);
  res.status(200).json("Protected Route");
});

// Login
authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const isUserExists = await userModel.findOne({ email });

  if (!isUserExists) {
    res.status(404).json({ message: "User does not exists" });
    return;
  }

  const hashedPassword = crypto
    .createHash("md5")
    .update(password, "utf8")
    .digest("hex");

  const matchedPassword = isUserExists.password === hashedPassword;

  if (!matchedPassword) {
    res.status(401).json({ message: "Invalid Password" });
    return;
  }

  const JWT_SECRET = process.env.JWT_SECRET;

  const loginToken = jwt.sign(
    {
      id: isUserExists._id,
      email: isUserExists.email,
    },
    JWT_SECRET,
  );

  res.cookie("jwt_token", loginToken);

  res.status(200).json({
    message: "User logged in successfully ",
  });
});

// get a specific user details
authRouter.get("/get-me", async (req, res) => {
  // get the jwt token
  const token = req.cookies.jwt_token;

  if (!token) {
    res.status(401).json({ message: "No token provided" });
    return;
  }

  try {
    const verifiedToken = jwt.verify(token, process.env.JWT_SECRET);

    const validUser = await userModel.findById(verifiedToken.id);

    res.json({
      name: validUser.name,
      email: validUser.email,
    });
  } catch (error) {
    res.status(401).json({ message: "Invalid token", error });
  }
});

module.exports = authRouter;
