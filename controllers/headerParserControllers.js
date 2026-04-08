
const headerParserControllers = {
    HPLanding: (req, res) => res.sendFile(process.cwd() + "/views/header.html"),

    whoami: (req, res) => {
        // console.log(req.headers)
        const data = {
            "ipaddress": req.headers.host,
            "language": req.headers['accept-language'],
            "software": req.headers["user-agent"]
        }
        res.json(data)
    }

}

export default headerParserControllers