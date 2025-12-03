const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  bookname: { 
    type: String, 
    trim: true 
  },
  price: { 
    type: Number, 
    min: 0 
  },
  des: { 
    type: String, 
    default: "No description provided" 
  }
}, {
  timestamps: true   
});

module.exports = mongoose.model('Booklist', bookSchema);
