const express = require("express");
const router = express.Router();

const postRoute = require("./posts.route");
const commentRoute = require("./comments.route");

//Mount
router.use("/posts", postRoute);
router.use("/comments", commentRoute);

module.exports = router;
