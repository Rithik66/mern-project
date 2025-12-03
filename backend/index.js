const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose');
const connectMongoDb = require('./config/connectDb')
const orderRouters = require('./route/orderRouter')
const bookListRouters = require('./route/bookListRouter') 
const admissionRouter = require('./route/admissionRouter')

connectMongoDb()
let app = express()

app.use(express.json())
app.use(cors())

app.use('/api/order' , orderRouters )
app.use('/api/order' , orderRouters )
app.use('/api/books' , bookListRouters)
app.use('/api/admission' , admissionRouter)


let PORT = 2000

app.listen(PORT , () => console.log('server runing 2000 port'))