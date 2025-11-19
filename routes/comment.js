import express from "express";
import commentController from "../controllers/commentController.js";

export const commentRouter = express.Router();

commentRouter.post("/:postId", commentController.addComment);
commentRouter.get("/:id", commentController.getComments);
