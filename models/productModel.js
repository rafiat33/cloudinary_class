const mongoose = require('mongoose')
const productSchema = new mongoose.Schema({
    fullName:{
        type: String,
        require: true
    },
    description:{
        type: String,
        require: true
    },
    price:{
        type: Number,
        require: true,
    
    },
    images:[{
        url: {
            type: String,
            required: true
        },
        public:{
        type: String,
        required: true
     }
    }]
},{timestamps:true});
const productModel = mongoose.model("product",productSchema)
module.exports = productModel