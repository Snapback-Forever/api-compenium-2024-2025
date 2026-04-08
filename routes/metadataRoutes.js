import express from "express"
import controllers from "../controllers/index.js"


const metaDataRouter = express.Router()

metaDataRouter
.route("/")
.get(controllers.MDland)

metaDataRouter
.route("/api/fileanalyse")
.post( controllers.upLoad, controllers.postFile )




export default metaDataRouter