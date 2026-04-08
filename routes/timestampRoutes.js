import express from "express"
import controllers from "../controllers/index.js"


const timestampRouter = express.Router()

timestampRouter
.route("/")
.get(controllers.TSland)

timestampRouter
.route("/api/:date?")
.get(controllers.doTime)

export default timestampRouter