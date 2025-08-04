const { imageUploader } = require("../utils/imageUploader");
require("dotenv").config();
const Profile=require("../model/Profile");
const User=require("../model/User")
//updating the profile because while signing up or while creating the user we have created a fake profile

//profile update
exports.updateProfile=async(req,res)=>{
    try{
        //fetch data
        const { dob,gender,about,profession,phnNumber}=req.body;
       
        //data validation
        if(!phnNumber){ 
            return res.status(400).json({
                success:false,
                message:"Phone number is required"
            }) 
        }
    //to procure profile id we need to find out user id first
    const user_id=req.user.id;
    const findUser=await User.findById(user_id);
    //update profile
    const updateProfile=await Profile.findByIdAndUpdate(findUser.profile,{
        dob,gender,about,profession,phnNumber
    },{new:true})

    return res.status(202).json({
        success:true,
        message:"Profile updated successfully",
        updateProfile
    })
    }
    catch(error){
        return res.status(401).json({
            success:false,
            message:error.message
        })
    }
}

//upload profile picture
exports.updateProfilePic=async(req,res)=>{
    try{
        const image=req.files.profileImage;
        console.log("File: ",image);
        // if(!image){
        //     return res.status(400).json({
        //         success:false,
        //         message:"Image not uploaded"
        //     })
        // }
         //upload image to cloudinary
    const uploadImage=await imageUploader(image,process.env.FOLDER_NAME,300,300);
    // console.log("uploadImage: ",uploadImage);
    // console.log("uploadImage: ",uploadImage.secure_url);
       //to procure profile id we need to find out user id first
       const user_id=req.user.id;
       const findUser=await User.findById(user_id);
       //update profile
       console.log("findUser: ",findUser);
       const updateProfileimage=await Profile.findByIdAndUpdate(findUser.profile,{
          image:uploadImage.secure_url
       },{new:true})

       if(updateProfileimage){
        return res.status(202).json({
            success:true,
            message:"Profile image updated successfully",
            updateProfileimage
        })
       }
    }
    catch(error){
        return res.status(401).json({
            success:false,
            message:error.message
        })
    }
}
//delete user
exports.deleteUser=async(req,res)=>{
    try{
        const userId=req.user.id;
        const existingUser=await User.findById(userId);
        if(!existingUser){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }
        await Profile.findByIdAndDelete(existingUser.profile);
        await User.findByIdAndDelete(userId);
        return res.status(202).json({
            success:true,
            message:"User deleted successfully"
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:error.message
        })
    }
}

//get user data

exports.getUser=async(req,res)=>{
    try{
        const userId=req.user.id;
        const existingUser=await User.findById(userId)
        .populate("profile")
        .populate("courses")
        .exec();
        if(!existingUser){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"User found successfully",
            existingUser
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(500).json({
            success:false,
            message:"User details couldn't be fetched"
        })
    }
}