const ratingAndReview=require("../model/ratingAndReview");
const courses=require("../model/Courses");
const { default: mongoose } = require("mongoose");

//create Rating
exports.createRatingAndReview=async(req,res)=>{
    try{
        //data fetch
        const {courseId,rating,review}=req.body;
        const userID=req.user.id;
        //data validation
        if(!courseId||!rating||!review){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }
        //check if user has enrolled in course or not
        const course=await courses.findById({courseId});
        if(!course.studentsEnrolled.includes(userID)){
            return res.status(400).json({
                success:false,
                message:"You have not enrolled in this course"
            })
        }
        //check if user has already given rating and review or not
        const checkRatingAndReview=await ratingAndReview.findOne({user:userID,course:courseId});
        if(checkRatingAndReview){
            return res.status(403).json({
                success:false,
                message:"You have already given rating and review"
            })
        }
        const newRatingAndReview=await ratingAndReview.create({user:userID,course:courseId,rating,review});
        const updateCourse=await courses.findByIdAndUpdate(courseId,{
            $push:{ratingAndReview:newRatingAndReview._id}
        },
        {new:true}
    );
        return res.status(200).json({
            success:true,
            message:"Rating and review created successfully",
            newRatingAndReview,
            course:updateCourse
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Error in creating rating and review"
        })
    }
}


//averageRating
exports.averageRating=async(req,res)=>{
    try{
        //courseId fetch
        const {courseId}=req.body;
        //fetching all ratings related to the courseId
    //     const rating=await ratingAndReview.findOne({course:new mongoose.Schema.Types.ObjectId(courseId)});
    //     let average
    //     if(!rating){
    //         return res.status(400).json({
    //             success:false,
    //             message:"This course has no rating and review",
    //             average:0
    //         })
    //     }
    //     const sum = rating.rating.reduce((acc, current) => acc + current, 0)
    //     average = sum / rating.rating.length;
    //     const updateRating=await ratingAndReview.findByIdAndUpdate(rating._id,{
    //         $push:{averageRating:average}
    //     },
    //     {new:true}
    // )
    // or
    
    const ratings=await ratingAndReview.aggregate([
        {
            //courseid is string we need to convert it into objectid
            $match:{
                course:new mongoosse.Schema.Types.ObjectId(courseId)
            },
            $group:{
                _id:null,
                averageRating:{$avg:"$rating"}
            }
        }
    ])
    if(ratings.length<0){
        return res.status(400).json({
            success:false,
            message:"This course has no rating and review",
            average:0
        })
    }
    const updateRating=await ratingAndReview.findByIdAndUpdate({course:new mongoose.Schema.Types.ObjectId(courseId)},{
        $push:{averageRating:ratings[0].averageRating}
    },
    {new:true})
    return res.status(200).json({
        success:true,
        message:"Average rating fetched successfully",
        updateRating,
        avgRating:ratings[0].averageRating
    })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Error in finding average"
        })
    }
}


//getAllRating
exports.getAllRatings=async(req,res)=>{
    try{
        //all ratings independent of course
        const allRatings=await ratingAndReview.find({})
                                        .populate({
                                            path:"user",
                                            select:"firstName lastName",
                                            populate:{
                                                path:"profile",
                                                select:"image"
                                            }
                                        })
                                        .populate({
                                            path:"course",
                                            select:"title"
                                        })
                                        .exec()
        if(!allRatings){
            return res.status(400).json({
                success:false,
                message:"No ratings found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"All ratings fetched successfully",
            allRatings
        })
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            success:false,
            message:"Error in getting all ratings"
        })
    }
}
