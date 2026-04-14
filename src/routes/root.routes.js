const express = require("express");
const { healthCheck } = require("../controllers/root.controller");

const router = express.Router();

router.get("/", healthCheck);

module.exports = router;
