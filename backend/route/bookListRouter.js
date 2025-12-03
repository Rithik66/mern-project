const express = require('express');
const { getBookListcontroller } = require('../controller/bookListController');
const router = express.Router();

router.get('/getbooklist', getBookListcontroller);

module.exports = router;
