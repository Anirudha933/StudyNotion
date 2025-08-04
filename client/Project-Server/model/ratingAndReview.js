const {
    Schema,
    model
} = require("mongoose");

const ratingAndReviewSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    course:{
        type:Schema.Types.ObjectId,
        ref:"Course",
        required:true
    },

    rating: {
        type: Number,
        required: true
    },
    averageRating: {
        type: Number,
        // required: true
    },
    review: {
        type: String,
        trim:true,
        required: true
    },

});

const ratingAndReviewModel = model("ratingAndReview", ratingAndReviewSchema)

module.exports = ratingAndReviewModel