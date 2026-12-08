const express = require("express");
const { create } = require("../controllers/user.controller");
const upload = require("../config/multer.config");

const router = express.Router();

router.post("/create", upload.array("files",6), create);

module.exports = router;