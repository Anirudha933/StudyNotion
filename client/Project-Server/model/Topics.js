const {
    Schema,
    model
  } = require("mongoose");
  
  const topicSchema = new Schema({
      title:{
          type: String,
          required: true
      },
      lectures:[{
          type: Schema.Types.ObjectId,
          ref: "Lecture"}]
  });
  
  const topicModel = model("Topic", topicSchema)
  
  module.exports = topicModel