const {
    Schema,
    model
  } = require("mongoose");
  
  const courseSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    whatYouWillLearn: {
        type: String,
        required: true,
        trim:true
    },
    studentsEnrolled: [{
       type:Schema.Types.ObjectId,
    //    required:true,
       ref:"User"
    }],
    instructor:{
        type:Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    description:{
        type: String,
        required: true
    },
    ratingAndReview:[{
        type:Schema.Types.ObjectId,
        ref:"ratingAndReview"
    }],
    Topics:[{
        type:Schema.Types.ObjectId,
        ref:"Topic"
    }],
    language:{
        type:String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    thumbnail:{
        type: String,
        required: true
    },
    category:{
        type: Schema.Types.ObjectId,
        ref: "Category",
        required: true
    }
  });
  
  const courseModel = model("Course", courseSchema)
  
  module.exports = courseModel