const productModel = require('../models/productModel');
const cloudinary = require('../config/cloudinary');
const fs = require('fs')

exports.addProduct = async (req, res) => {
    try{
        const{ name, description, price} = req.body;
        const files = req.files
        
        const imageDetails = [];

        for(const image of files){
            await cloudinary.analysis.uploader.upload(image.path);
            const fileInfo = {
                url: result.secure_url,
                publicId: result.public_id
            }
            imageDetails.push(fileInfo)
            fs.unlinkSync(image.path)
        }
         const product = new productModel({
            name,
            description,
            price,
            images
        })
    } catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

exports.getAll = async (req, res) => {
    try {
        const product= await userModel.find();

        res.status(200).json({
            message: "Fetched all product successfully",
            data: users
        });
    } catch (error) {
        console.error("Error fetching product:", error); // Log actual error
        res.status(500).json({
            message: "An error occurred while fetching product"
        });
    }
};

exports.getOne = async(req, res)=>{
  try{
    const {id} = req.params;
    const product = await productModel.find(id)
    if(!user){
      return res.status(404).json({
        message:"product can not be found"
    
    });
    }
      return res.status(200).jso({
        message:"product found succesfully",
        data: user
      
      });
    
  }catch(err){
    return res.status(500).json({
      message:error.message
    });
  }
};


exports.updateProduct = async (req,res) =>{
  const {productId} = req.params
  const file = req.file

  try{
    const{ name,description, price,} = req.body
    const resource = await cloudinary.uploader.upload(file.path)
    const images = {
      url: resource.secure_url,
      publicId: resource.public_id,
    }
    //const data = { fullName, email: email?.toLowerCase(), password, gender, profilePicture: images}

    const updateProduct = await productModel.findByIdAndUpdate(productId, data, { new: true})
    if(!this.updateProduct) {
      return res.status(404).json({
        message: 'product not found',
      })
    }
    await cloudinary.uploader.destroy(updateProduct.profilePicture.publicId)
    fs.unlinkSync(file.path)
    return res.status(200).json({
      message: "User updated successfully",
      data: updatedProduct,
    })
  }catch(err) {
    fs.unlinkSync(req.file.path)
    return res.status(500).json({
      message:'Error updating user',
      data: error.message

      
    })
  }
}


exports.deleteProduct = async(req, res)=>{
    try{
        const id = req.params.id;
        const product = await userModel.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({
                message: "product not found"
            })
        }
       //Delete the user's image from cloudinary
       await cloudinary.uploader.destroy(user.profilePicture.publicId)

       res.status(200).json({
        message: "product deleted successfully",
        data: user
       })
    } catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}




