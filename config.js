import dotenv from "dotenv"

if(process.env.NODE_ENV !== "prduction") {
    dotenv.config()
}

const config = {
    MONGO_URI: process.env.MONGO_URI,
    PORT: process.env.PORT
}

export default config