const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { MONGO_URI } = require("./config");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI);

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));

app.listen(5000, () => console.log("Server running on 5000"));
