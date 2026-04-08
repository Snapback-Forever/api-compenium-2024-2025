import express from "express"
import cors from "cors"
import db from "./db/index.js"
import router from "./routes/index.js"

const app = express()

app.use(cors())
app.use(express.json())
app.set("json spaces", 2)

app.use(express.urlencoded({ extended: true }))
app.use(express.static(process.cwd() + "/public"))

app.use(router)

db.connect(app)

export default app