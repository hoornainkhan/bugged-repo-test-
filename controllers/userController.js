const { getUser } = require("../services/userService");

function fetchUser(req, res) {
    const user = getUser(req.params.id);
    res.json(user.name); // ❌ user may be undefined
}

module.exports = { fetchUser };