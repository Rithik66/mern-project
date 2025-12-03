const { orderbook, getAllBooks, deletOder } = require("../services/orderService")


const orderBookController = async (req , res) =>{
    try{
        let order = await orderbook(req.body)
        console.log('controller :' , order)
        res.status(200).json({ success: true, data: order })
        
    }
    catch(error){
        console.log('controller error :',error)
        res.status(500).json({ success: false, error: 'internal server error' })
    }

};

const ordergetAllBooks = async (req , res) =>{
   try{

    let result = await getAllBooks()
     res.status(200).json({ success: true, data: result })
    console.log("check data", result)
    
   }
   catch(error){
    console.log("error :",error)
    res.status(500).json({ success: false, error: "internal server error" })
   }

}
const deletOrderBooks = async (req , res) =>{
   try{
    const id = req.params.id
    let result = await deletOder(id)
     res.status(200).json({ success: true, data: result })
    console.log("check data", result)
    
   }
   catch(error){
    console.log("error :",error)
    res.status(500).json({ success: false, error: "internal server error" })
   }

}



module.exports = {orderBookController , ordergetAllBooks , deletOrderBooks}