import db from "../db/index.js"

const format = (arr) => arr.map( entry => ({ 

    description: entry.description,
    duration: `${entry.duration} minutes`,
    date: entry.date.toDateString()

 })

)

const exerciseControllers = {

    exerciseLanding: (req, res) => res.sendFile(process.cwd() + "/views/exercise.html"),

    saveUser: (req, res) => {
        let { username } = req.body

        db
            .User
            .findOne({ username })
            .then(data => {

                if (!data) {

                    let newUser = new db.User({ username })
                    newUser
                        .save()
                        .then(data => res.json({ username: data.username, id: data.id }))

                } else {

                    return res.json({ username: data.username, id: data.id })

                }

            })
    },

    saveAnExercise: (req, res) => {

        let { _id } = req.params
        let { description, duration, date } = req.body
        let exercise = {}

        exercise.userId = _id
        exercise.description = description
        exercise.duration = Number(duration)
        exercise.date = new Date(date)

        let newExercise = new db.Exercise(exercise)
        newExercise
            .save()
            .then(data => {

                db
                    .User
                    .findByIdAndUpdate({ _id: data.userId }, { $push: { logs: data._id } }, { new: true })
                    .populate({ path: "logs" })
                    .exec()
                    .then(data => {
                        let formattedLogs = format(data.logs)
                        return res.json({ username: data.username, logs: formattedLogs })
                    })


            })

    },

    getAllUsers: (req, res)=> {
        db
        .User
        .find({})
        .then(data => res.json(data))
    },

    getLogs: (req, res) => {
        let { _id } = req.params
        let { to, from, limit} = req.query
        let parsedTo = Number( new Date(to).getTime() )
        let parsedFrom = Number( new Date(from).getTime() )
        let parsedLimit = parseInt(limit)

        db
        .User
        .findById({ _id })
        .populate({ path: "logs" })
        .exec()
        .then(data => {

            if( from !== undefined && to === undefined  && limit === undefined ) {
                let fromArr = data.logs.filter(exercise => Number( exercise.date.getTime()) >= parsedFrom )
                return res
                .json({ 

                    count: data.logs.length,
                    username: data.username,
                    logs: format(fromArr)

                 })
            } 

            if(from === undefined && to !== undefined && limit === undefined) {
                let toArr = data.logs.filter(exercise, Number( exercise.date.getTime()) <= parsedTo )
                return res
                .json({ 

                    count: data.logs.length,
                    username: data.username,
                    logs: format(toArr)

                 })
            }

            if(from === undefined && to === undefined && limit !== undefined) {
                let limitArr = data.logs.slice(0, parsedLimit)
                return res
                .json({ 

                    count: data.logs.length,
                    username: data.username,
                    logs: format(limitArr)

                 })
            }

            if(from !== undefined && to === undefined && limit !== undefined) {
                let fromArr = data.logs.filter(exercise => Number( exercise.date.getTime()) >= parsedFrom ).slice(0, parsedFrom)
                return res
                .json({ 

                    count: data.logs.length,
                    username: data.username,
                    logs: format(fromArr)

                 })
            }

            if(from !== undefined && to !== undefined && limit === undefined) {
                let toFromArr = data.logs.filter(exercise => Number( exercise.date.getTime()) >= parsedFrom && Number(exercise.date.getTime()) <= parsedTo ) 
                return res
                .json({ 

                    count: data.logs.length,
                    username: data.username,
                    logs: format(toFromArr)

                 })
            }

            if(from === undefined && to !== undefined && limit !== undefined) {
                let toArr = data.logs.filter(exercise => Number( exercise.date.getTime()) <= parsedTo ).slice(0, parsedLimit)
                return res
                .json({ 

                    count: data.logs.length,
                    username: data.username,
                    logs: format(toArr)

                 })
            }

            if(from !== undefined && to !== undefined && limit !== undefined) {
                let allArr = data.logs.filter(exercise => Number( exercise.date.getTime()) <= parsedTo && Number( exercise.date.getTime() >= parsedFrom )).slice(0, parsedLimit)
                return res
                .json({ 

                    count: data.logs.length,
                    username: data.username,
                    logs: format(allArr)

                 })
            }

            return res
            .json({ 

                count: data.logs.length,
                username: data.username,
                logs: format(data.logs)

             })
            
        })

    }

}

export default exerciseControllers