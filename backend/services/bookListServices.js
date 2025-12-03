const Booklist = require('../schemas/bookListSchema')

const getBookListService = async () =>{
    try{
    let allboook = await Booklist.find()
    console.log('get all book',allboook)
   return allboook
        
    }
    catch(error){
        console.log("error",error)
    }
    
}

module.exports = {getBookListService}