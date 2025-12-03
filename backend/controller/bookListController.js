const { getBookListService } = require("../services/bookListServices")

const getBookListcontroller = async (req , res) =>{
   try{
console.log("ewrtwertwert")
    let result = await getBookListService()
     res.status(200).json({succes : true , data : result})
    console.log("===chekc data",result)
    
   }
   catch(error){
    console.log("error :",error)
    res.status(500).json({succes:false , error :"internal server error"})
   }

}

module.exports = {getBookListcontroller}