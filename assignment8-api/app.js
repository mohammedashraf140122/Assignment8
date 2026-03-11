const express = require("express");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/books");

const app = express();
app.use(express.json());

async function start() {
  const db = await connectDB();
  app.locals.db = db;

  app.use("/", bookRoutes);

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}

start();