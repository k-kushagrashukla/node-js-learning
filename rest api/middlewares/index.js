const fs = require('fs');  // add this line

function logReqRes(filename){
    return(req,res,next)=>{
        fs.appendFile(
            filename,
            `\n${Date.now()}:${req.ip} ${req.ethod}: ${req.path}\n`,
            (err,data)=>{
                next();
            }
        );
    };
}

module.exports={
    logReqRes,
}