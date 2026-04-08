import express from "express"
import controllers from "../controllers/index.js"


const exerciseRouter = express.Router()

exerciseRouter
    .route("/")
    .get(controllers.exerciseLanding)

exerciseRouter
    .route("/api/users")
    .post(controllers.saveUser)

exerciseRouter
    .route("/api/users/:_id/exercises")
    .post(controllers.saveExercise)

exerciseRouter
    .route("/api/users/all")
    .get(controllers.getUsers)

exerciseRouter
    .route("/api/users/:_id/logs")
    .get(controllers.getLogs)

export default exerciseRouter