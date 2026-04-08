import landingControllers from "./landingControllers.js";
import exerciseControllers from "./exerciseControllers.js";
import headerParserControllers from "./headerParserControllers.js";
import metaDataControllers from "./metadataControllers.js";
import timestampControllers from "./timestampControllers.js";
import urlContorllers from "./urlControllers.js"

const controllers = {


    exerciseLanding: exerciseControllers.exerciseLanding,
    saveUser: exerciseControllers.saveUser,
    saveExercise: exerciseControllers.saveAnExercise,
    getUsers: exerciseControllers.getAllUsers,
    getLogs: exerciseControllers.getLogs,

    HPLanding: headerParserControllers.HPLanding,
    whoami: headerParserControllers.whoami,

    MDland: metaDataControllers.MDland,
    upLoad: metaDataControllers.upLoadFile,
    postFile: metaDataControllers.postFile,

    TSland: timestampControllers.TSland,
    doTime: timestampControllers.doTime,

    URLland: urlContorllers.URLland,
    postURL: urlContorllers.postUrl,
    getURl: urlContorllers.getUrl,
    getAllUrls: urlContorllers.getAllUrls,

    land: landingControllers.land,
}

export default controllers