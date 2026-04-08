import mongoose from "mongoose";
import config from "../config.js";


const connect = (app) => {

    mongoose
        .connect(config.MONGO_URI)
        .then(() => app
            .listen(config.PORT, () => {
                console.log("The goose is on the loose")
                console.log("And tiny ears listen ...")
            }))
}

export default connect