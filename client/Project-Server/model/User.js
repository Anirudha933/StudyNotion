const {
    Schema,
    model
  } = require("mongoose");
  
  const userSchema = new Schema({
    firstName:{
        type: String,
        required: true
    },
    lastName:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    confirmPassword:{
        type: String,
        // required: true
    },
    accType:{
        type: String,
        enum: ["Admin","Student","Instructor"],
        required: true
    },
    courses:[{
        type: Schema.Types.ObjectId,
        ref: "Course"
    }],
    profile:{
        type:Schema.Types.ObjectId,
        ref: "Profile"
    },
    token:{
        type:String
    },
    resetPasswordTokenExpires:{
        type:Date
    },
    otp:{
        type:Schema.Types.ObjectId,
        ref: "OTP"
    },
    courseProgress:{
        type:Schema.Types.ObjectId,
        ref: "CourseProgress"
    }
  });
  
  const userModel = model("User", userSchema)
  
  module.exports = userModel