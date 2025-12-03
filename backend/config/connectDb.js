const mongoose = require('mongoose')

const connectMongoDb = () =>{
    try{
        let connect = mongoose.connect('mongodb://localhost:27017/agaram')
        console.log('connect mongo db',connect)
    }
    catch(error){
        console.log("error mongoose :", error)
    }
}

module.exports = connectMongoDb

