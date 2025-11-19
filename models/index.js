import { sequelize as loader } from '../config/index.js'
import { DataTypes } from 'sequelize'
import UserModel from './user.js'
import PostModel from './post.js'
import CommentModel from './comment.js'
export const sequelize = loader

export const User = UserModel(sequelize, DataTypes)
export const Post = PostModel(sequelize, DataTypes)
export const Comment = CommentModel(sequelize, DataTypes)

User.hasMany(Post, { foreignKey: "user_id", as: "posts" })
Post.belongsTo(User, { foreignKey: "user_id", as: "author" })

User.hasMany(Comment, { foreignKey: "user_id", as: "comments" })
Comment.belongsTo(User, { foreignKey: "user_id", as: "author" })

Post.hasMany(Comment, { foreignKey: "post_id", as: "comments" })
Comment.belongsTo(Post, { foreignKey: "post_id", as: "post" })
