const {
    Schema,
    model
} = require("mongoose");

const categorySchema = new Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        trim:true,
        required:true
    },
    course:[{
        type:Schema.Types.ObjectId,
        required:true,
        ref:"Course"
    }]
});

const categoryModel = model("Category", categorySchema)

module.exports = categoryModel