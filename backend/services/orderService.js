const Order = require('../schemas/orderSchem');

const orderbook = async (order) => {
    try {
        console.log('service file:', order);

        const orderedBook = new Order({
            bookName: order.bookName,
            price: order.price,
            qun: 1
        });

        const result = await orderedBook.save();
        console.log('result', orderedBook);

        return result; 
    } catch (error) {
        console.log("service error:", error);
        throw error; // rethrow for controller to handle
    }
};

const getAllBooks = async () =>{
    try{
    let allboook = await Order.find()
    console.log('get all book',allboook)
   return allboook
        
    }
    catch(error){
        console.log("error",error)
    }
    
}

const deletOder = async (order) => {
    try {
    console.log("000000000",order)
const result = await Order.findByIdAndDelete(order)
        return result; 
    } catch (error) {
        console.log("service error:", error);
        throw error; 
    }
};

module.exports = { orderbook , getAllBooks , deletOder};
