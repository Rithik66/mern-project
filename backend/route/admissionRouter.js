const express = require('express');
const { handleAdmission } = require('../controller/admissionController');
const router = express.Router();

router.post('/user', handleAdmission);

module.exports = router;
