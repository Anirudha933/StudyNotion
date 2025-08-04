const {
    Schema,
    model
  } = require("mongoose");
  
  const lectureSchema = new Schema({
      title:{
          type: String,
          required: true
      },
      timeDuration:{
        type:String,
        required:true
      },
      description:{
        type:String,
      },
      videoURL:{
        type: String
      },
      cloudinaryPublic_id:{
        type: String
      }
  });
  
  const lectureModel = model("Lecture", lectureSchema)
  
  module.exports = lectureModel