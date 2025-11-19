import dotenv from 'dotenv'
import { Sequelize } from 'sequelize'
dotenv.config()

const { DB_NAME, DB_HOST, DB_PASS, DB_USER } = process.env

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    host: DB_HOST,
    dialect: "mysql",
    logging:false
})