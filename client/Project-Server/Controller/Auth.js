const User=require("../model/User");
const OTP=require("../model/otp");
const Profile=require("../model/Profile");
const generateOTP=require("otp-generator");
require("dotenv").config();
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
// const nodeMailer=require("nodemailer");
const mailSender = require("../utils/mailSender");
const mongoose = require("mongoose");
//sendOTP
exports.sendOTP=async(req,res)=>{
   //check if user already exists or not
       try{ 
        const {email}=req.body;
        if (!email) {
            return res.status(400).send('Email is required');
          }
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already exists"
            })
        }
   //if user doesn't exist then generate otp
            let otp=generateOTP.generate(6,{
                lowerCaseAlphabets:false,
                upperCaseAlphabets:false,
                specialChars:false
            });
        let existingOTP=await OTP.find({otp});
        
        //generated otp shouldn't match with any otp shored in database

        while(existingOTP){
            otp=generateOTP.generate(6,{
                lowerCaseAlphabets:false,
                upperCaseAlphabets:false,
                specialChars:false
            });
            //checking again if the otp is present in db or not
            existingOTP=await OTP.findOne({otp});
          
        //storing in database
        const otpPayload={
            email,
            otp
        }
        const dataBaseEntry=await OTP.create(otpPayload);
        console.log(dataBaseEntry);
        res.status(202).json({
            success:true,
            message:"OTP generated successfully",
            otp
        })
        }
    }
        catch(error){
            console.log(error.message);
            res.status(400).json({
                success:false,
                message:"OTP couldn't be generated"
            })
        }

}
//SignUp
exports.signUP=async(req,res)=>{
    try{
        const {
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            accType,
            otp
        }=req.body;
        //Making sure all the fields are filled
        console.log("Confirm Password: ",confirmPassword);
if(!firstName || !lastName || !email || !password || !confirmPassword || !otp){
    return res.status(400).json({
        success:false,
        message:"All fields are required"
    })
}
        //Email validation
        const regexString = process.env.EMAIL_REGEX;
        let regex;

        if (regexString) {
            try {
                // Attempt to create a RegExp object from the string
                const match = regexString.match(/^\/(.+)\/([gimyus]*)$/);
                if (match) {
                    regex = new RegExp(match[1], match[2]);
                } else {
                    // If no slashes, treat the whole string as the pattern
                    regex = new RegExp(regexString);
                    console.warn("EMAIL_REGEX does not have slashes, treating as full pattern:", regexString);
                }
            } catch (error) {
                console.error("Error creating RegExp from EMAIL_REGEX:", error);
                // Handle the error appropriately, maybe skip validation or return an error
                return { success: false, message: "Invalid email regex configuration." };
            }
        }
        //Checking if user already exists or not
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already exists"
            })
        }
        
        //Procuring recent otp from database
        const recentOTP=await OTP.find({email}).sort({createdAt:-1}).limit(1);

        console.log("Recent OTP: ",recentOTP[0].otp);
        if(recentOTP.length<=0){
            res.status(400).json({
                success:false,
                message:"OTP not found"
            })
        }
        else if(otp!==recentOTP[0].otp){
            return res.status(400).json({
                success:false,
                message:"Incorrect OTP"
            })
        }
       
        //Checking if password and confirm password are same or not
        if(password!==confirmPassword){
            return res.status(400).json({
                success:false,
                message:"Password and confirm password are not same"
            })
        }
        //Hashing the password and storing in database
        const hashedPassword=await bcrypt.hash(password,10);

        const profile=await Profile.create({
            dob:null,
            gender:null,
            image:`https://api.dicebear.com/9.x/initials/svg?seed=${firstName}${lastName}`,
            about:null,
            profession:"developer",
            phnNumber:null,
        })
        console.log("Profile details: ",profile);
        const userPayLoad=await User.create({
            firstName,
            lastName,
            email,
            password:hashedPassword,
            profile:profile._id,
            accType
        })

        res.status(200).json({
            success:true,
            message:"Signed Up successfully",
            userPayLoad
        })
    
    }
    catch(error){
        console.log(error.message);
        res.status(400).json({
            success:false,
            message:"User couldn't be created"
        })
    }
}
//LogIn
exports.LogIn=async(req,res)=>{
    try{
        const {email,password}=req.body;
        //verifying if the email is signed up or not
        if(!email||!password){
            return res.status(403).json({
                success:false,
                message:"Please enter all fields"
            })
        }
        const existingEmail=await User.findOne({email});
        console.log("Email procured while login: ",existingEmail);
        if(!existingEmail){
            return res.status(400).json({
                success:false,
                message:"User doesn't exist sign up first"
            })
        }
        //if user is registered than check if the password entered is correct or not
        const isPasswordCorrect=await bcrypt.compare(password,existingEmail.password);
        if(!isPasswordCorrect){
            return res.status(400).json({
                success:false,
                message:"Incorrect Password"
            })
        }
        else{
            const payload={
                email:existingEmail.email,
                id:existingEmail._id,
                // password:existingEmail.password
                role:existingEmail.accType
            }
            const token=jwt.sign(payload,process.env.JWT_SECRET,{
                expiresIn:"2h",
            })
            existingEmail.token=token;
            existingEmail.password=undefined;
            console.log("ExistingEmail: ",existingEmail);
            
            const options={
                expiresIn:Date.now(3*24*60*60*1000)
            }
            res.cookie("token",token,options).status(200).json({
                success:true,
                token,
                message:"Loged in successfully"
            })

        }
        

    }
    catch(error){
        console.log(error.message);
        res.status(400).json({
            success:false,
            message:"User couldn't be loged in"
        })
    }
}


//ChangePassword
exports.changePassword=async(req,res)=>{
    try{
        const {email,oldPassword,newPassword}=req.body;
        if(!oldPassword||!newPassword){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }
        const user=await User.findOne({email});
        const checkOldPassword=await bcrypt.compare(oldPassword,user.password);
        if(!checkOldPassword){
            return res.status(400).json({
                success:false,
                message:"Enter recent old password"
            })
        }
        const newHashedPassword=await bcrypt.hash(newPassword,10);
        user.password=newHashedPassword;
       //sending email of password changed successfully
   
        await mailSender(email,"Password changed successfully",`Password Changed successfully your new password is: ${newPassword}`)
        res.status(200).json({
            success:true,
            message:"Password Changed successfully"
        })

    }
    catch(error){
        console.log(error.message);
        return res.status(400).json({
            success:false,
            message:"Password couldn't be changed"
        })
    }
}


