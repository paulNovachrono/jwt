const app = require("./src/app");
const connectToDb = require("./src/config/db.js");

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`App is Running on Prot ${PORT}`);
});

connectToDb();
