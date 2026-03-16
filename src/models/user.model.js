const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
  },
  age: Number,
  password: String,
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
