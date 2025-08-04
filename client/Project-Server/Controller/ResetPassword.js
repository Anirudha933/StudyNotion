const User=require("../model/User");
const {mailSender} = require("../utils/mailSender");
const bcrypt=require("bcrypt")
//ResetPasswordToken
exports.resetPasswordToken=async(req,res)=>{
    try{
        //get email from req.body
        const {email}=req.body;
        console.log("email: ",email);
        //verify if the user exits or not
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User doesn't exist"
            })
        }
        //generate token
        const token=await crypto.randomUUID();
        console.log("token generated for resetpassword: ",token);
        //update user with token and expiresIn time
        const updateDetails=await User.findOneAndUpdate({email},
            {
                token:token,
                resetPasswordTokenExpires:Date.now()+5*60*1000
            },
            {new:true}
        )
        if(!updateDetails){
            return res.status(400).json({
                success:false,
                message:"Token cannot be successfully added to the database"
            })
        }
        //generate link with token
        const link=`http://localhost:5173/resetPassword/${token}`;
        //send link in email
        try{
               await mailSender(email,"Link for reset Password",link)
        }
        catch(error){
            console.log(error.message);
            return res.status(401).json({
                success:false,
                message:"Mail with link for update password couldn't be sent successfully"
            })
        }
        //send response
        return res.status(202).json({
            success:true,
            message:"link for update password sent successfully"
        })
    }
    catch(error){
        return res.status(400).json({
            success:false,
            message:"Error while completing the task"
        })
    }
}


//ResetPassword
exports.resetPassword=async(req,res)=>{
    try{
        //data fetch
        const {password,confirmPassword,token}=req.body;
        //data validation
        if(password!==confirmPassword){
            return res.status(400).json({
                success:false,
                message:"Password is not matching"
            })
        }
        //validation on token
        if(!token){
            return res.status(400).json({
                success:false,
                message:"Token not found"
            })
        }
        //fetching user information using token
        const user=await User.findOne({token})
        if(!user){
            return res.status(400).json({
                success:false,
                message:"Token is invalid"
            })
        }
        //token expiry check
       if(user.resetPasswordTokenExpires<Date.now()){
            return res.status(400).json({
            success:false,
            message:"Token expired"
            })
       }
        //hashing password
      
       
          const  hashedPassword=await bcrypt.hash(password,10);
      
        //updating user with new reset password
        const updatedUser=await User.findOneAndUpdate(
            {
                token
            },
            {
                password:hashedPassword
            },
            {new:true}
        )
        .populate("profile")
        .exec();
        //returning response
        return res.status(202).json({
            success:true,
            message:"Password reset successfully",
            updatedUser
        })
    }
    catch(error){
        return res.status(400).json({
            success:false,
            message:"Password  couldn't be reset"
        })
    }
}