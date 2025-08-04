const Razorpay = require('razorpay');
require('dotenv').config();
exports.instance=async(req,res)=>{
    try{
        new Razorpay({
            key_id:process.env.RAZORPAY_KEY_ID,
            key_secret:process.env.RAZORPAY_KEY_SECRET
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