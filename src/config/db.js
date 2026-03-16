const { default: mongoose } = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const MONGOURI = process.env.MONGO_URI;

async function connectToDb() {
  await mongoose
    .connect(MONGOURI)
    .then(() => console.log(`DB connected`))
    .catch((e) => console.log(e));
}

module.exports = connectToDb;
