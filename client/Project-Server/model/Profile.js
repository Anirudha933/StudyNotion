const {
    Schema,
    model
  } = require("mongoose");
  
  const profileSchema = new Schema({
        dob:{
            type: String,
            // required: true
        },
        gender:{
            type: String,
            // required: true
        },
        image:{
            type: String,
            // required: true
        },
        about:{
            type: String,
            trim:true
            // required: true
        },
        profession:{
            type: String
        },
        phnNumber:{
            type:Number,
            // required:true
        },
  });
  
  const profileModel = model("Profile", profileSchema)
  
  module.exports = profileModel