import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true
    },

    logs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exercise"

    }]

})


const User = mongoose.model("User", userSchema)


export default User