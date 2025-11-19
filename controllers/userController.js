import { User } from "../models/index.js";

class UserController {
  async addUSer(req, res) {
    await User.create(req.body);
    res.status(201).send({ ok: true });
  }

  async getUsers(req, res) {
    const users = await User.findAll();
    res.send({ users });
  }

  async getUserById(req, res) {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      include: "posts",
    });
    if (!user) {
      return res.status(404).send({ message: "user not found" });
    }
    res.status(200).send({ user });
  }
}

export default new UserController();
