import express from "express"
import controllers from "../controllers/index.js"


const urlShortnerRouter = express.Router()

urlShortnerRouter
    .route("/")
    .get(controllers.URLland)

urlShortnerRouter
    .route("/api/shorturl/:short?")
    .post(controllers.postURL)
    .get(controllers.getURl)

urlShortnerRouter
    .route("/api/get-all")
    .get(controllers.getAllUrls)

export default urlShortnerRouter