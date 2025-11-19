import express from "express";
import { sequelize } from "./models/index.js";
import { userRouter } from "./routes/user.js";
import { postRouter } from "./routes/post.js";
import { commentRouter } from "./routes/comment.js";
const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.use("/users", userRouter);
app.use("/posts", postRouter);
app.use("/comments", commentRouter);

sequelize.sync().then(() => {
  console.log("DB SYNC");
});

app.listen(4002, () => console.log("http://localhost:4002"));
