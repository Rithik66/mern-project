const mongoose =  require('mongoose')

const orderSchema = new mongoose.Schema({
    bookName : {type : String},
    price : {type : Number},
    qun : {type : Number},
    ava : {type:Boolean , default:false}
})

module.exports = mongoose.model('Order' , orderSchema)