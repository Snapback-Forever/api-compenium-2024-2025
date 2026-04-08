
import dns from "dns"
import db from "../db/index.js"

const urlShortner = {
    URLland: (req, res) => res.sendFile(process.cwd() + "/views/url.html"),

    postUrl: (req, res) => {

        let { url } = req.body
        let regex = /^https?:\/\/www\.[\w]+\.[a-z]{2,3}\/?$/
        let result = regex.test(url)

        if (result) {
            let usable = url.split(/www\./)[1]
            dns.lookup(usable, (err, addresses) => {
              if (err) {
                return res.json("invalid url")
            } else {

                db
                .Url
                .findOne({ url })
                .then(data => {
                    if(data){
                       return res.json({ original_url: data.url, short_url: data.short })
                    } else {

                        db
                        .Url
                        .countDocuments({})
                        .exec()
                        .then(count => {
                            let newCount = count += 1 
                          let newUrl = new db.Url({ url, short: newCount })
                        newUrl
                        .save()
                        .then(data => res.json({ original_url: data.url, short_url: data.short }))     
                    })
                        
                    }
                })

            }  
            })
            
        } else {
            return res.json({ error: 'invalid url' })
        }
    },

    getUrl: (req, res) => {

        let { short } = req.params

        db
        .Url
        .findOne({ short })
        .then(data => {
            if(!data){
               return res.json({ error: "no data found for that code" })
            } else {
               res
               .status(200)
               .redirect(data.url) 
            }
            
        })
        .catch(err => res.json({ error: err }))
    },

    getAllUrls: (req, res) => {
        db
        .Url
        .find({})
        .then(data=> res.json({ data }))
    }

}

export default urlShortner