require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
require("./config/redis");

const messageRoutes = require("./routes/messageRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", messageRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
