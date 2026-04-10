var ImageKit = require("imagekit");
var mongoose = require('mongoose');

var imagekit = new ImageKit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT
});

// function create that take file from us and upload on imagekit
function uploadFile(file){
    return new Promise((resolve, reject) => {    // we create promise bcz we don,t know kitna time lgega file upload hone me
       // we file upload call resolve , if not upload or any error come then call reject  
       imagekit.upload({  
        file:file.buffer,   // buffer ke andr hi original file hoti hai
        fileName:(new mongoose.Types.ObjectId()).toString(),   // random name hoga files ka same nhi hoga
        folder:"rohan-audio"    // create folder of name rohan-audio and store files in that

       },(error,result)=>{  // if file not upload -> error, if uplaod -> result
            if(error){
                reject(error);
            } else {
                resolve(result);
            }
       })
    });
}
module.exports = uploadFile;