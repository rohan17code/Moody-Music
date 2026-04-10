const mongoose = require('mongoose')


function connectDb(){
    mongoose.connect(process.env.MONGODB_URL)   // to excess url
    .then(()=>{
        console.log('Connected to MongoDB');
    })
    .catch((err)=>{     // if error come
        console.error('Error connecting to MongoDB:', err)
    })
}
module.exports =  connectDb    // call in server.js