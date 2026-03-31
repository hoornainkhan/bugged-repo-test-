const express = require("express");
const { fetchUser } = require("../controllers/userController");

const router = express.Router();

router.get("/user/:id", fetchUsers); // ❌ wrong function name

module.exports = router;