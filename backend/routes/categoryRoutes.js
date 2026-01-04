const express = require("express");
const Category = require("../models/Category");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

router.post("/", auth, async (req, res) => {
  const category = await Category.create(req.body);
  res.json(category);
});

module.exports = router;
