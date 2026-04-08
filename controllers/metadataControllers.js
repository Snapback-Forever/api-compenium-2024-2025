import multer from "multer"

const upload = multer({ dest: "data/uploads/" })

const metaDataControllers = {
    MDland: (req, res)=> res.sendFile( process.cwd() + "/views/metadata.html" ),

    upLoadFile: upload.any(),

    postFile: ( req, res )=> {
        console.log( req.files )
        res.json({ 

            name: req.files[0].originalname,
            type: req.files[0].mimetype,
            size: req.files[0].size

        })
    },

    }
    
    export default metaDataControllers