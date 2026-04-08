

const timestampControllers = {
    TSland: (req, res)=> res.sendFile(process.cwd() + "/views/time.html"),

    doTime: (req, res) => {
        let { date } = req.params

        if(!date){
            let date = new Date(Date.now())
            return res.json({
                "unix": date.getTime(),
                "utc": date.toUTCString()
            })
        }

        if(/\d{12,}/.test(date)) {
            let nD = Number(date)
            let time = new Date(nD).getTime()
            res.json({
                "unix": time,
                "utc": new Date(nD).toUTCString()
            })
        } 

        if(new Date(date).toLocaleDateString() == "Invalid Date") {
            return res.json({ error: new Date(date).toLocaleDateString() })
        } 

        return res.json({
            "unix": new Date(Number(date)).getTime(),
            "utc": new Date(date).toUTCString()
        })

    }
    }
    
    export default timestampControllers