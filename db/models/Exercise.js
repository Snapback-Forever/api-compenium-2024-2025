import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema(
    {

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },

        description: {
            type: String,
            default: ""
        },

        duration: {
            type: Number,
            default: 5
        },

        date: {
            type: Date,
            default: Date.now
        }

    }, {

    timestamps: true

})

const Exercise = mongoose.model("Exercise", exerciseSchema)

export default Exercise