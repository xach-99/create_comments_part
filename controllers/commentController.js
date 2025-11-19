import { Comment } from "../models/index.js";

class CommentController {
    async addComment(req, res) {
        const { postId } = req.params;
        const body = {
            post_id: postId,
            ...req.body
        }
        console.log(body)

        await Comment.create(body);
        res.status(201).send({ ok: true });
    }

    async getComments(req, res) {
        const { id } = req.params;
        const comment = await Comment.findByPk(id, {
            include: "author"
        });
        res.status(200).send({ comment });
    }
}

export default new CommentController();