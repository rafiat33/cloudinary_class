const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    gender: {
        type: String,
        required: true,
        enum: ['male', 'female']
    },
    profilePicture: {
        url: {
            type: String,
            required: true
        },
        publicId: {  // renamed from 'public' to 'publicId' for clarity
            type: String,
            required: true
        }
    }
}, { timestamps: true });

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;
