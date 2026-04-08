

const landingControllers = {
land: (req, res)=> res.sendFile(process.cwd() + "/views/index.html")
}

export default landingControllers