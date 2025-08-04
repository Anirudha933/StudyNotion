const {
    Schema,
    model
  } = require("mongoose");
  
  const courseProgressSchema = new Schema({
       courseID:{
        type: Schema.Types.ObjectId,
        ref: "Course"
       },
       lectures:[
        {
            type: Schema.Types.ObjectId,
            ref: "Lecture"
        }
       ]
  });
  
  const courseProgressModel = model("courseProgress", courseProgressSchema)
  
  module.exports = courseProgressModel