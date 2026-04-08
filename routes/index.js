import express from "express"
import landingRouter from "./landingRoutes.js";
import exerciseRouter from "./exerciseRoutes.js";
import headerParserRouter from "./headerParserRoutes.js"
import metaDataRoutes from "./metadataRoutes.js"
import timestampRouter from "./timestampRoutes.js";
import urlRouter from "./urlShortenerRoutes.js";

const router = express.Router()


router.use("/", landingRouter)

router.use("/tracker", exerciseRouter)

router.use("/header", headerParserRouter)

router.use("/meta", metaDataRoutes)

router.use("/time", timestampRouter)

router.use("/url", urlRouter)



export default router