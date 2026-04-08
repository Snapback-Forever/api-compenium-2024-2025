import express from "express"
import controllers from "../controllers/index.js"


const headerParserRouter = express.Router()

headerParserRouter
    .route("/")
    .get(controllers.HPLanding)

headerParserRouter
    .route("/api/whoami")
    .get(controllers.whoami)

export default headerParserRouter