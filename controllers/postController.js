import { Comment, Post, User } from "../models/index.js";

class PostController {
  async addPost(req, res) {
    await Post.create(req.body);
    res.status(201).send({ ok: true });
  }

  async getPosts(req, res) {
    const posts = await Post.findAll();
    res.send({ posts });
  }

  async getPostById(req, res) {
    const { id } = req.params;
    const post = await Post.findByPk(id, {
      include: [
      {
        model: User,
        as: "author",
        attributes: ["name"]
      },
      {
        model: Comment,
        as: "comments",
        attributes: ["content"],
        include: [
          {
            model: User,
            as: "author",
            attributes: ["name"]
          }
        ]
      }
    ]
    });
    res.send({ post });
  }

  async deletePost(req, res) {
    const { id } = req.params;
    const find = await Post.findByPk(id);
    if (!find) {
      return res.status(404).send({ message: "not found" });
    }
    await Post.destroy({
      where: {
        id: id,
      },
    });
    res.status(200).send({ ok: true });
  }
}

export default new PostController();
