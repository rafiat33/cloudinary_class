const userModel = require('../models/userModel');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

exports.createUser = async (req, res) => {
  try {
    const { firstName, lastName,email,  } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: 'display picture is required' });
    }

    // Check if user already exists
    const userExists = await userModel.findOne({ email: email.toLowerCase() });
    if (userExists) {
      // Delete uploaded file to clean up
      fs.unlinkSync(file.path);
      return res.status(400).json({ message: 'User already registered' });
    }

    // Upload file to cloudinary
    const result = await cloudinary.uploader.upload(file.path);

    // Delete file locally after upload
    fs.unlinkSync(file.path);

    const image = {
      url: result.secure_url,
      publicId: result.public_id,
    };

    // Create new user
    const user = new userModel({
      firstName,
      lastName,
      email: email.toLowerCase(),
      displayPicture: displayPicture
    });

    await user.save();

    return res.status(201).json({
      message: 'User registered successfully',
      user,
    });
  } catch (error) {
    // Attempt to clean up uploaded file if exists
    if (req.file && req.file.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (err) {
        console.error('Failed to delete file after error:', err.message);
      }
    }
    return res.status(500).json({
      message: error.message,
    });
  }
};



exports.getAll = async (req, res) => {
    try {
        const users = await userModel.find();

        res.status(200).json({
            message: "Fetched all users successfully",
            data: users
        });
    } catch (error) {
        console.error("Error fetching users:", error); // Log actual error
        res.status(500).json({
            message: "An error occurred while fetching users"
        });
    }
};

exports.getOne = async(req, res)=>{
  try{
    const {id} = req.params;
    const user = await userModel.find(id)
    if(!user){
      return res.status(404).json({
        message:"User can not be found"
    
    });
    }
      return res.status(200).jso({
        message:"User found succesfully",
        data: user
      
      });
    
  }catch(err){
    return res.status(500).json({
      message:error.message
    });
  }
};


exports.updateUser = async (req,res) =>{
  const {userId} = req.params
  const file = req.file

  try{
    const{ firstName,lastName, email,displayPicture} = req.body
    const resource = await cloudinary.uploader.upload(file.path)
    const images = {
      url: resource.secure_url,
      publicId: resource.public_id,
    }
    const data = { firstName,lastName, email: email?.toLowerCase(), profilePicture: images}

    const updatedUser = await userModel.findByIdAndUpdate(userId, data, { new: true})
    if(!updatedUser) {
      return res.status(404).json({
        message: 'User not found',
      })
    }
    await cloudinary.uploader.destroy(updatedUser.profilePicture.publicId)
    fs.unlinkSync(file.path)
    return res.status(200).json({
      message: "User updated successfully",
      data: updatedUser,
    })
  }catch(err) {
    fs.unlinkSync(req.file.path)
    return res.status(500).json({
      message:'Error updating user',
      data: error.message

      
    })
  }
}


exports.deleteUser = async(req, res)=>{
    try{
        const id = req.params.id;
        const user = await userModel.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({
                message: "User not found"
            })
        }
       //Delete the user's image from cloudinary
       await cloudinary.uploader.destroy(user.profilePicture.publicId)

       res.status(200).json({
        message: "User deleted successfully",
        data: user
       })
    } catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}




