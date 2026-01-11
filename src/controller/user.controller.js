const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");

module.exports = {
  async GET_USERS(req, res) {
    let users = await readDb("users");
    let { id } = req.params;
    if (id) {
      let findUser = users.find(user => user.id == id);
      if (!findUser)
        return res.status(404).json({ message: "User not found", status: 404 });
      return res.json(findUser);
    }
    return res.json(users);
  },
  async DELETE_USER(req, res) {
    let { id } = req.params;
    let users = await readDb("users");
    let findUser = users.find(user => user.id == id);
    if (!findUser)
      return res.status(404).json({ message: "User not found", status: 404 });
    users = users.filter(user => user.id != id);
    await writeDb("users", users);
    return res.json({ message: "User successfully deleted", status: 200 });
  },
  async CREATE_USER(req, res) {
    let newUser = req.body;
    let users = await readDb("users");

    newUser = { id: users.length ? users.at(-1).id + 1 : 1, ...newUser };

    users.push(newUser);

    await writeDb("users", users);

    return res.status(201).json({
      message: "User successfully created",
      status: 201,
      id: newUser.id,
    });
  },
  async UPDATE_USER(req, res) {
    let { id } = req.params;
    let users = await readDb("users");
    let findUser = users.find(user => user.id == id);
    if (!findUser)
      return res.status(404).json({ message: "User not found", status: 404 });
    let idx = users.findIndex(user => user.id == id);
    users[idx] = { ...users[idx], ...req.body };
    await writeDb("users", users);
    return res.json({ message: "User successfully updated", status: 200 });
  },
};
