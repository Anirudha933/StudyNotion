const mailSender = require("../utils/mailSender");

exports.contactUs=async(req,res)=>{
    try{
        //data fetch
        const {firstName,lastName,email,message}=req.body;
        //data validation
        if(!firstName||!lastName||!email||!message){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }
        //send email to user and admin
        await mailSender(email,"Your query has been submitted",message)
        res.status(200).json({
            success:true,
            message:"Message sent successfully"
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