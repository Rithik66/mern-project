const express = require('express');
const { orderBookController, ordergetAllBooks, deletOrderBooks } = require('../controller/orderController');
const router = express.Router();

router.post('/book', orderBookController);
router.get('/getAllbook', ordergetAllBooks);
router.delete('/deleteorders/:id', deletOrderBooks);

module.exports = router;
