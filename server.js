const express = require('express')
require('./config/database')
const userRouter = require('./routes/userRouter')
const cloudinary = require('./config/cloudinary'); // your cloudinary config
const fs = require('fs');
const PORT =8976;
//const PORT = process.env.PORT || 8976;
const app = express()

app.use(express.json())
app.use(userRouter)

app.listen(PORT,() =>{
    console.log(`Server is running on ${PORT}`)
})

