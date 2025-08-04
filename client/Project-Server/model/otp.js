const { mailSender } =require("../utils/mailSender");

const {
    Schema,
    model
} = require("mongoose");

// import mailSender from "../utils/mailSender";
const otpSchema = new Schema({
    email: {
        type: String,
        required: true
    },
    otp: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 5 * 60 * 1000,
        required: true,
        trim: true
    },
});
  
const sendingEmail = async (email, otp) => {
    try {
        const mailSending=await mailSender(email,"OTP through mail for sign up",otp);
        if(!mailSending){
            throw error
        }
        console.log("Email sent succesfully: ",mailSending);
    }
    catch (error) {
        console.log("Error occured while sending email: ",error.message);
    }
}

// always use traditional function syntax instead of arrow function in pre and post middleware 
otpSchema.pre("save",async function(next){
    // console.log("Email: ",typeof(this.email),"OTP: ",typeof(this.otp));
    await sendingEmail(this.email,this.otp)
    next()
})

const otpModel = model("OTP", otpSchema)

module.exports = otpModel



