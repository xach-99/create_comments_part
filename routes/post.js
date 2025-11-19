import express from "express";
import postController from "../controllers/postController.js";

export const postRouter = express.Router();

postRouter.post("/", postController.addPost);
postRouter.get("/", postController.getPosts);
postRouter.get("/:id", postController.getPostById);
postRouter.delete("/:id", postController.deletePost);