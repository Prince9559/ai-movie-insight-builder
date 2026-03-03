const express = require("express");
const router = express.Router();
const { fetchMovie } = require("../controllers/movieController");

router.post("/", fetchMovie);

module.exports = router;