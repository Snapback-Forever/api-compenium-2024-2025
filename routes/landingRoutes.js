import express from "express"
import controllers from "../controllers/index.js"

const landingRouter = express.Router()

landingRouter
.route("/")
.get(controllers.land)

export default landingRouter